import { Navigation } from "../components/Nav";
import { publications } from "@/lib/talks/registry";
import { presentationSeconds, readingTimeMinutes } from "@/lib/talks/publication";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Talks",
  description: "Interactive talks and essays by Juan Rivillas.",
  alternates: { canonical: "/talks" },
};

export default function TalksIndex() {
  return (
    <>
      <Navigation />
      <main className="talk-index">
        <div className="talk-index-inner">
          <p className="talk-kicker">Talks and interactive essays</p>
          <h1 className="font-editorial">Read the argument. Or give the talk.</h1>
          <p className="talk-lede">
            One publication, two ways through it. The essay and the slides share their mathematics, their figures, and their sources.
          </p>
          {publications.map((publication) => (
            <article key={publication.slug} className="talk-publication-card">
              <p className="talk-kicker">{publication.number}</p>
              <div>
                <h2>{publication.title}</h2>
                <p className="talk-lede">{publication.subtitle}</p>
                <p className="talk-meta-row">
                  <span>{readingTimeMinutes(publication)} min read</span>
                  <span>{Math.round(presentationSeconds(publication) / 60)} min talk</span>
                  {publication.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </p>
              </div>
              <div className="talk-actions">
                <Link className="talk-button primary" href={`/talks/${publication.slug}`}>
                  Read
                </Link>
                <Link className="talk-button" href={`/talks/${publication.slug}/present`}>
                  Present
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
