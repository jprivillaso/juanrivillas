import type { Article } from "@/.contentlayer/generated";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

// Posts without a `language` are the older Portuguese ones.
const isEnglish = (article: Article) => article.language === "en";

/**
 * Picks what to read after `current`: the posts published right after it,
 * then, if there aren't enough, the ones published right before it.
 * Only posts in the same language are suggested.
 */
export function pickNextUp(current: Article, articles: Article[], limit = 3): Article[] {
  const timeline = articles
    .filter((article) => article.published && isEnglish(article) === isEnglish(current))
    .sort(
      (a, b) =>
        new Date(a.date).getTime() - new Date(b.date).getTime() || a.slug.localeCompare(b.slug),
    );

  const index = timeline.findIndex((article) => article.slug === current.slug);
  if (index === -1) {
    return timeline.reverse().slice(0, limit);
  }

  const newer = timeline.slice(index + 1);
  const older = timeline.slice(0, index).reverse();

  return [...newer, ...older].slice(0, limit);
}

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(
    new Date(date),
  );

type Props = {
  articles: Article[];
};

export const NextUp: React.FC<Props> = ({ articles }) => {
  if (articles.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="next-up-heading"
      className="bg-gradient-to-tl from-black via-zinc-900 to-black"
    >
      <div className="px-6 py-16 mx-auto max-w-7xl lg:px-8">
        <h2
          id="next-up-heading"
          className="flex items-center gap-3 text-3xl font-bold tracking-tight text-zinc-100 font-display"
        >
          Next up
          <ArrowRight className="w-7 h-7" aria-hidden="true" />
        </h2>

        <ul className="grid grid-cols-1 gap-4 mt-8 md:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/blog/${article.slug}`}
                className="flex flex-col h-full p-6 duration-300 border group rounded-xl border-zinc-700 hover:border-zinc-400 hover:bg-zinc-800/40 md:p-8"
              >
                <time
                  dateTime={new Date(article.date).toISOString()}
                  className="text-xs text-zinc-400"
                >
                  {formatDate(article.date)}
                </time>
                <h3 className="mt-3 text-xl font-medium duration-300 text-zinc-200 group-hover:text-white font-display lg:text-2xl">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm duration-300 text-zinc-400 group-hover:text-zinc-200 line-clamp-3">
                  {article.description}
                </p>
                <span className="flex items-center gap-1 pt-6 mt-auto text-sm duration-300 text-zinc-400 group-hover:text-zinc-100">
                  Read post
                  <ArrowRight
                    className="w-4 h-4 duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
