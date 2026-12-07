import { allArticles } from "@/.contentlayer/generated";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Generated at build time for every published post, like the post pages.
export const dynamic = "force-static";
export const dynamicParams = false;

export const alt = "Blog post cover";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type RouteParams = {
  slug: string;
};

export function generateStaticParams(): RouteParams[] {
  return allArticles.filter((p) => p.published).map((p) => ({ slug: p.slug }));
}

const titleFontSize = (title: string) => {
  if (title.length <= 30) return 92;
  if (title.length <= 55) return 76;
  return 62;
};

export default async function Image({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const article = allArticles.find((p) => p.slug === slug);

  const title = article?.title ?? "juanrivillas.com";
  const date = article
    ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(
        new Date(article.date),
      )
    : "";

  const calSans = await readFile(join(process.cwd(), "public/fonts/CalSans-SemiBold.ttf"));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        color: "#fafafa",
        backgroundColor: "#000000",
        backgroundImage: "linear-gradient(135deg, #18181b 0%, #000000 55%, #27272a 100%)",
        fontFamily: "Cal Sans",
      }}
    >
      <div style={{ display: "flex", fontSize: 30, color: "#a1a1aa" }}>juanrivillas.com</div>

      <div
        style={{
          display: "flex",
          fontSize: titleFontSize(title),
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 30,
          color: "#a1a1aa",
        }}
      >
        <div style={{ display: "flex" }}>Juan Rivillas</div>
        <div style={{ display: "flex" }}>{date}</div>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Cal Sans", data: calSans, weight: 600, style: "normal" }],
    },
  );
}
