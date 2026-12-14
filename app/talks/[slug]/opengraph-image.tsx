import { getPublication, publications } from "@/lib/talks/registry";
import { ImageResponse } from "next/og";

export const alt = "On the Shoulders of Giants";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return publications.map((publication) => ({ slug: publication.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const publication = getPublication(slug);
  const title = publication?.title ?? "Talks";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#090C12",
          color: "#E8EDF2",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#D9A066" }}>INTERACTIVE TALK</div>
        <div style={{ fontSize: 84, lineHeight: 1, maxWidth: 900 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#94A3B8" }}>
          <div>Juan Rivillas</div>
          <div>juanrivillas.com</div>
        </div>
      </div>
    ),
    size,
  );
}
