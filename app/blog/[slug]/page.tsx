import { Feedback } from "@/app/components/Feedback";
import { Mdx } from "@/app/components/Mdx";
import { Newsletter } from "@/app/components/Newsletter";
import { NextUp, pickNextUp } from "@/app/components/NextUp";
import { allArticles } from "@/.contentlayer/generated";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "./header";

import "./mdx.css";

// These pages should be fully static so they render reliably on platforms
// that may not support dynamic App Router routing for Turbopack builds.
export const dynamic = "force-static";
export const dynamicParams = false;

type RouteParams = {
  slug: string;
  language?: string;
};

type Props = {
  // Next 16 treats `params` as async in Server Components.
  params: Promise<RouteParams>;
};

export async function generateStaticParams(): Promise<RouteParams[]> {
  return allArticles
    .filter((p) => p.published)
    .map((p) => ({
      slug: p.slug,
    }));
}

// Without this every post shares the site-wide title, description and image,
// so link previews (social networks, chat apps) all look the same.
// The preview image comes from `opengraph-image.tsx` in this folder.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = allArticles.find((p) => p.slug === slug);

  if (!article) {
    return {};
  }

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://www.juanrivillas.com/blog/${article.slug}`,
      siteName: "juanrivillas.com",
      locale: article.language === "en" ? "en-US" : "pt-BR",
      type: "article",
      publishedTime: new Date(article.date).toISOString(),
      authors: ["Juan Rivillas"],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const project = allArticles.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-zinc-50 min-h-screen">
      <Header project={project} slug={project.slug} />

      <article className="px-4 py-12 mx-auto prose prose-zinc prose-quoteless">
        <Mdx code={project.body.code} />
      </article>

      <Feedback slug={project.slug} />

      <NextUp articles={pickNextUp(project, allArticles)} />
    </div>
  );
}
