import { allArticles } from "@/.contentlayer/generated";
import { publications } from "@/lib/talks/registry";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.juanrivillas.com";
  const staticRoutes = ["", "/now", "/blog", "/books", "/projects", "/social", "/talks"].map((path) => ({
    url: `${base}${path || "/"}`,
  }));
  const posts = allArticles
    .filter((article) => article.published)
    .map((article) => ({ url: `${base}/blog/${article.slug}` }));
  const talks = publications.map((publication) => ({
    url: `${base}/talks/${publication.slug}`,
  }));
  return [...staticRoutes, ...posts, ...talks];
}
