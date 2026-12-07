import { allArticles } from "@/.contentlayer/generated";

// Prerender the feed at build time, like the blog post pages.
export const dynamic = "force-static";

const SITE_URL = "https://www.juanrivillas.com";
const FEED_URL = `${SITE_URL}/rss.xml`;

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export function GET() {
  const articles = allArticles
    .filter((article) => article.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const items = articles
    .map((article) => {
      const url = `${SITE_URL}/blog/${article.slug}`;

      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
      <description>${escapeXml(article.description)}</description>
    </item>`;
    })
    .join("\n");

  // Use the newest post date so the feed only changes when the content does.
  const lastBuildDate = articles.length > 0 ? new Date(articles[0].date) : new Date();

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Juan Rivillas</title>
    <link>${SITE_URL}/blog</link>
    <description>Posts by Juan Rivillas about software engineering, distributed systems and AI.</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate>
    <atom:link href="${FEED_URL}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
