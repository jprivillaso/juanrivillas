import { allArticles } from "@/.contentlayer/generated";
import { type Comment, MAX_MESSAGE_LENGTH, MAX_NAME_LENGTH } from "@/util/feedback";
import { Redis } from "@upstash/redis";
import type { NextApiRequest, NextApiResponse } from "next";
import { createHash, randomUUID } from "node:crypto";

// Only the most recent comments are returned.
const MAX_COMMENTS_SHOWN = 100;
// One comment per visitor every few seconds, to slow down spam.
const COMMENT_COOLDOWN_SECONDS = 20;

const lovesKey = (slug: string) => ["loves", "blog", slug].join(":");
const commentsKey = (slug: string) => ["comments", "blog", slug].join(":");

const isPublishedSlug = (slug: unknown): slug is string =>
  typeof slug === "string" && allArticles.some((a) => a.published && a.slug === slug);

/**
 * Same rule as the view counter: on localhost, or without Upstash config,
 * nothing is read from or written to the database.
 */
function getRedis(req: NextApiRequest): Redis | null {
  let hostname = "";
  try {
    hostname = new URL(`http://${req.headers.host ?? ""}`).hostname;
  } catch {
    // Unparseable Host header: treat as a normal (non-local) request.
  }
  const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
  const hasUpstashConfig =
    Boolean(process.env.UPSTASH_REDIS_REST_URL) && Boolean(process.env.UPSTASH_REDIS_REST_TOKEN);

  return isLocalhost || !hasUpstashConfig ? null : Redis.fromEnv();
}

function clientIp(req: NextApiRequest): string {
  const header = (name: string) => {
    const value = req.headers[name];
    return Array.isArray(value) ? value[0] : value;
  };

  return (
    header("x-nf-client-connection-ip") ??
    header("x-forwarded-for")?.split(",")[0].trim() ??
    req.socket.remoteAddress ??
    "unknown"
  );
}

const cleanText = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "no-store");

  const body = typeof req.body === "object" && req.body !== null ? req.body : {};
  const slug = req.method === "GET" ? req.query.slug : body.slug;

  if (!isPublishedSlug(slug)) {
    return res.status(400).json({ message: "Unknown post" });
  }

  const redis = getRedis(req);

  try {
    if (req.method === "GET") {
      if (!redis) {
        return res.status(200).json({ loves: 0, comments: [] });
      }

      const [loves, comments] = await Promise.all([
        redis.get<number>(lovesKey(slug)),
        redis.lrange<Comment>(commentsKey(slug), 0, MAX_COMMENTS_SHOWN - 1),
      ]);

      return res.status(200).json({ loves: loves ?? 0, comments });
    }

    if (req.method !== "POST") {
      return res.status(405).json({ message: "Method not allowed" });
    }

    if (body.action === "love" || body.action === "unlove") {
      if (!redis) {
        // Not persisted: the client keeps its own count.
        return res.status(200).json({ loves: null });
      }

      const key = lovesKey(slug);
      let loves = body.action === "love" ? await redis.incr(key) : await redis.decr(key);
      if (loves < 0) {
        await redis.set(key, 0);
        loves = 0;
      }

      return res.status(200).json({ loves });
    }

    if (body.action === "comment") {
      const name = cleanText(body.name) || "Anonymous";
      const message = cleanText(body.message);

      if (!message) {
        return res.status(400).json({ message: "Write a comment first." });
      }
      if (name.length > MAX_NAME_LENGTH || message.length > MAX_MESSAGE_LENGTH) {
        return res.status(400).json({ message: "That name or comment is too long." });
      }

      const comment: Comment = {
        id: randomUUID(),
        name,
        message,
        createdAt: new Date().toISOString(),
      };

      if (redis) {
        // The IP is only kept as a short-lived hash, for the cooldown.
        const visitor = createHash("sha256").update(clientIp(req)).digest("hex").slice(0, 32);
        const allowed = await redis.set(["ratelimit", "comment", visitor].join(":"), 1, {
          nx: true,
          ex: COMMENT_COOLDOWN_SECONDS,
        });
        if (allowed === null) {
          return res
            .status(429)
            .json({ message: "You're commenting too fast. Try again in a few seconds." });
        }

        await redis.lpush(commentsKey(slug), comment);
      }

      return res.status(201).json({ comment });
    }

    return res.status(400).json({ message: "Unknown action" });
  } catch (error) {
    console.error("Feedback API error:", error);
    return res.status(500).json({ message: "Something went wrong. Please try again." });
  }
}
