import type { Metadata } from "next";

import { Navigation } from "../components/Nav";
import { type Book, books } from "./books";

export const metadata: Metadata = {
  title: "Books",
  description: "Books I've read, grouped by the year I finished them.",
};

const years = [...new Set(books.flatMap((book) => (book.finished ? [book.finished] : [])))].sort(
  (a, b) => b - a,
);

function BookList({ books }: { books: Book[] }) {
  return (
    <ul className="mt-4 divide-y divide-zinc-800">
      {books.map((book) => (
        <li key={`${book.title}-${book.author}`} className="py-5 first:pt-0 last:pb-0">
          <h4 className="text-xl font-medium text-zinc-200 font-display">{book.title}</h4>
          <p className="mt-1 text-sm text-zinc-500">{book.author}</p>
        </li>
      ))}
    </ul>
  );
}

export default function BooksPage() {
  const reading = books.filter((book) => book.reading);
  const previous = books.filter((book) => book.previous);

  return (
    <div className="relative pb-16">
      <Navigation />
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="max-w-2xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">Books</h2>
          <p className="mt-4 text-zinc-400">
            The books I've read, grouped by the year I finished them.
          </p>
        </div>
        <div className="w-full h-px bg-zinc-800" />

        <div className="max-w-3xl mx-auto space-y-12 lg:mx-0">
          {reading.length > 0 && (
            <section>
              <h3 className="text-2xl font-bold tracking-tight text-zinc-100">Reading now</h3>
              <BookList books={reading} />
            </section>
          )}

          {years.map((year) => (
            <section key={year}>
              <h3 className="text-2xl font-bold tracking-tight text-zinc-100">{year}</h3>
              <BookList books={books.filter((book) => book.finished === year)} />
            </section>
          ))}

          {previous.length > 0 && (
            <section>
              <h3 className="text-2xl font-bold tracking-tight text-zinc-100">Previous years</h3>
              <BookList books={previous} />
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
