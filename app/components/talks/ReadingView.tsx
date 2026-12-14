"use client";

import { flattenSlides, presentationSeconds, readingTimeMinutes } from "@/lib/talks/publication";
import type { Publication } from "@/lib/talks/types";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";

import { BlockView } from "./BlockView";
import { HeroField } from "./HeroField";

export function ReadingView({ publication }: { publication: Publication }) {
  const slides = flattenSlides(publication);
  const citeNumbers = Object.fromEntries(publication.references.map((reference, index) => [reference.id, index + 1]));
  const minutes = readingTimeMinutes(publication);
  const talkMinutes = Math.round(presentationSeconds(publication) / 60);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(publication.acts[0]?.chapters[0]?.id ?? "");

  useEffect(() => {
    const root = document.scrollingElement ?? document.documentElement;
    const onScroll = () => {
      const max = root.scrollHeight - root.clientHeight;
      setProgress(max <= 0 ? 0 : root.scrollTop / max);
    };
    onScroll();
    root.addEventListener("scroll", onScroll, { passive: true });
    return () => root.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.getAttribute("data-chapter");
        if (id) setCurrent(id);
      },
      { rootMargin: "-20% 0px -55% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [publication.slug]);

  return (
    <article style={themeStyle(publication)}>
      <header className="talk-topbar">
        <Link href="/talks">Talks</Link>
        <span className="font-meta" style={{ color: "var(--talk-faint)", fontSize: "0.75rem" }}>
          {publication.number}
        </span>
        <Link href={`/talks/${publication.slug}/present`}>Present</Link>
      </header>
      <div className="talk-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <header className="talk-hero">
        <HeroField />
        <div className="talk-hero-copy">
          <p className="talk-kicker">Interactive talk / {publication.number}</p>
          <h1>{publication.title}</h1>
          <p className="talk-subtitle">{publication.subtitle}</p>
          <p className="talk-lede">{publication.lede}</p>
          <p className="talk-byline">
            {publication.author}, {publication.role}
          </p>
          <p className="talk-meta-row">
            <span>{minutes} min read</span>
            <span>{talkMinutes} min talk</span>
            <span>{slides.length} slides</span>
          </p>
          <div className="talk-actions" style={{ marginTop: "1.5rem" }}>
            <a className="talk-button primary" href={`#${publication.acts[0]?.chapters[0]?.id ?? "story"}`}>
              Explore the story
            </a>
            <Link className="talk-button" href={`/talks/${publication.slug}/present`}>
              Enter presentation mode
            </Link>
          </div>
        </div>
      </header>
      <div className="talk-layout">
        <nav className="talk-contents" aria-label="Chapters">
          {publication.acts.map((act) => (
            <div key={act.id}>
              <p className="talk-act-label">{act.numeral}</p>
              <p className="talk-act-name">{act.title}</p>
              <ol>
                {act.chapters.map((chapter) => (
                  <li key={chapter.id}>
                    <a href={`#${chapter.id}`} aria-current={current === chapter.id ? "true" : undefined}>
                      {chapter.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>
        <div>
          {publication.acts.map((act) => (
            <section key={act.id} aria-labelledby={`act-${act.id}`}>
              <header className="talk-chapter" id={act.id}>
                <p className="talk-kicker">{act.numeral}</p>
                <h2 id={`act-${act.id}`}>{act.title}</h2>
                <p className="talk-lede">{act.description}</p>
              </header>
              {act.chapters.map((chapter) => (
                <section key={chapter.id} id={chapter.id} data-chapter={chapter.id} className="talk-chapter">
                  {chapter.kicker ? <p className="talk-kicker">{chapter.kicker}</p> : null}
                  <h2>{chapter.title}</h2>
                  {chapter.essay.map((block, index) => (
                    <BlockView key={`${chapter.id}-${index}`} block={block} mode="essay" cites={citeNumbers} />
                  ))}
                </section>
              ))}
            </section>
          ))}
          <section className="talk-references" id="references">
            <h2>References</h2>
            <p className="talk-disclosure">
              Experiments that use constructed numbers say so in the figure. Historical photographs were left out unless a license was obvious enough to vendor.
            </p>
            <ol>
              {publication.references.map((reference) => (
                <li key={reference.id} id={`ref-${reference.id}`}>
                  <span className="font-meta" style={{ color: "var(--talk-history)" }}>
                    {reference.year}
                  </span>
                  <p style={{ margin: "0.3rem 0 0" }}>
                    {reference.authors}. <em>{reference.title}</em>
                    {reference.detail ? `. ${reference.detail}` : ""}
                  </p>
                  {reference.url ? (
                    <a href={reference.url} style={{ color: "var(--talk-math)" }}>
                      {reference.url.replace(/^https:\/\//, "")}
                    </a>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </article>
  );
}

function themeStyle(publication: Publication): CSSProperties {
  return {
    ["--talk-math" as string]: publication.theme.accent,
    ["--talk-science" as string]: publication.theme.science,
    ["--talk-history" as string]: publication.theme.history,
  };
}
