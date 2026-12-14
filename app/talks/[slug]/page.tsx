import { ReadingView } from "@/app/components/talks/ReadingView";
import { getPublication, publications } from "@/lib/talks/registry";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type RouteParams = { slug: string };

export function generateStaticParams(): RouteParams[] {
  return publications.map((publication) => ({ slug: publication.slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { slug } = await params;
  const publication = getPublication(slug);
  if (!publication) return {};
  return {
    title: publication.title,
    description: publication.description,
    alternates: { canonical: `/talks/${publication.slug}` },
    openGraph: {
      title: publication.title,
      description: publication.description,
      type: "article",
      url: `/talks/${publication.slug}`,
    },
  };
}

export default async function TalkPage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const publication = getPublication(slug);
  if (!publication) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: publication.title,
    description: publication.description,
    datePublished: publication.publishedAt,
    author: { "@type": "Person", name: publication.author },
    mainEntityOfPage: `https://www.juanrivillas.com/talks/${publication.slug}`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReadingView publication={publication} />
    </>
  );
}
