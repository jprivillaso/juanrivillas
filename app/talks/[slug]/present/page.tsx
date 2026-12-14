import { Presentation } from "@/app/components/talks/Presentation";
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
  return {
    title: publication ? `Present · ${publication.title}` : "Present",
    robots: { index: false, follow: false },
  };
}

export default async function PresentPage({
  params,
  searchParams,
}: {
  params: Promise<RouteParams>;
  searchParams: Promise<{ view?: string }>;
}) {
  const { slug } = await params;
  const { view } = await searchParams;
  const publication = getPublication(slug);
  if (!publication) notFound();
  return <Presentation publication={publication} presenter={view === "presenter"} />;
}
