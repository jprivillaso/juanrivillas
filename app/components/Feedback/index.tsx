"use client";

import { type Comment, MAX_MESSAGE_LENGTH, MAX_NAME_LENGTH } from "@/util/feedback";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

type Props = {
  slug: string;
};

const formatDate = (date: string) =>
  new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(date));

async function postFeedback(payload: Record<string, unknown>) {
  const response = await fetch("/api/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      typeof data?.message === "string" ? data.message : "Something went wrong. Please try again.",
    );
  }

  return data;
}

export const Feedback: React.FC<Props> = ({ slug }) => {
  const lovedStorageKey = `loved:${slug}`;

  const [loves, setLoves] = useState(0);
  const [loved, setLoved] = useState(false);
  const [loving, setLoving] = useState(false);

  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    try {
      setLoved(window.localStorage.getItem(lovedStorageKey) === "1");
    } catch {
      // localStorage unavailable: the heart just starts empty.
    }

    (async () => {
      try {
        const response = await fetch(`/api/feedback?slug=${encodeURIComponent(slug)}`, {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data = await response.json();
        if (typeof data?.loves === "number") setLoves(data.loves);
        if (Array.isArray(data?.comments)) setComments(data.comments);
      } catch {
        // ignore: the section still works for new feedback
      }
    })();

    return () => controller.abort();
  }, [slug, lovedStorageKey]);

  const toggleLove = async () => {
    if (loving) return;

    const next = !loved;
    const previousLoves = loves;

    // Update right away, then settle on the server's count.
    setLoving(true);
    setLoved(next);
    setLoves(Math.max(0, previousLoves + (next ? 1 : -1)));

    try {
      const data = await postFeedback({ slug, action: next ? "love" : "unlove" });
      // No count back means it wasn't saved (local dev), so don't remember it either.
      if (typeof data?.loves === "number") {
        setLoves(data.loves);
        try {
          if (next) window.localStorage.setItem(lovedStorageKey, "1");
          else window.localStorage.removeItem(lovedStorageKey);
        } catch {
          // ignore
        }
      }
    } catch {
      setLoved(!next);
      setLoves(previousLoves);
    } finally {
      setLoving(false);
    }
  };

  const submitComment = async (event: React.FormEvent) => {
    event.preventDefault();
    if (sending || !message.trim()) return;

    setSending(true);
    setError("");

    try {
      const data = await postFeedback({ slug, action: "comment", name, message });
      if (data?.comment) setComments((current) => [data.comment as Comment, ...current]);
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section aria-label="Feedback" className="px-4 pb-16 mx-auto max-w-prose">
      <div className="pt-10 border-t border-zinc-200">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={toggleLove}
            aria-pressed={loved}
            aria-label={loved ? "Remove your love from this post" : "Love this post"}
            className={`flex items-center gap-2 px-4 py-2 border rounded-full duration-200 ${
              loved
                ? "border-rose-200 bg-rose-50 text-rose-600"
                : "border-zinc-300 text-zinc-700 hover:border-rose-300 hover:text-rose-600"
            }`}
          >
            <Heart className={`w-5 h-5 ${loved ? "fill-current" : ""}`} aria-hidden="true" />
            <span className="text-sm font-medium tabular-nums">
              {Intl.NumberFormat("en-US", { notation: "compact" }).format(loves)}
            </span>
          </button>
          <p className="text-sm text-zinc-600">
            {loved ? "Thanks for the love!" : "Enjoyed this post? Leave some love."}
          </p>
        </div>

        <h2 className="mt-12 text-2xl font-bold tracking-tight text-zinc-900 font-display">
          Comments{comments.length > 0 ? ` (${comments.length})` : ""}
        </h2>

        <form onSubmit={submitComment} className="mt-6 space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (optional)"
            aria-label="Your name (optional)"
            maxLength={MAX_NAME_LENGTH}
            disabled={sending}
            className="w-full px-4 py-2.5 bg-white border rounded-lg border-zinc-300 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 disabled:opacity-50"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Leave a comment"
            aria-label="Your comment"
            required
            rows={4}
            maxLength={MAX_MESSAGE_LENGTH}
            disabled={sending}
            className="w-full px-4 py-2.5 bg-white border rounded-lg border-zinc-300 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 disabled:opacity-50"
          />
          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={sending || !message.trim()}
              className="px-5 py-2.5 text-sm font-medium text-white duration-200 rounded-lg bg-zinc-900 hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? "Posting..." : "Post comment"}
            </button>
            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
          </div>
        </form>

        {comments.length === 0 ? (
          <p className="mt-8 text-sm text-zinc-500">No comments yet.</p>
        ) : (
          <ul className="mt-8 space-y-6">
            {comments.map((comment) => (
              <li key={comment.id}>
                <p className="text-sm">
                  <span className="font-semibold text-zinc-900">{comment.name}</span>
                  <time dateTime={comment.createdAt} className="ml-2 text-zinc-500">
                    {formatDate(comment.createdAt)}
                  </time>
                </p>
                <p className="mt-1 whitespace-pre-line break-words text-zinc-700">
                  {comment.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
