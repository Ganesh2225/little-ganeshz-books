"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { BookCard } from "@/components/books/BookCard";
import { ComingSoonCard } from "@/components/books/ComingSoonCard";
import { PeekModal } from "@/components/books/PeekModal";
import { AmazonStoreSelect } from "@/components/store/AmazonStoreSelect";
import { getCatalogSeries, getCatalogThemes, publishedBooks } from "@/data/catalog";
import type { Book, BookTheme } from "@/data/books";

const themeFilters = getCatalogThemes();
const seriesFilters = getCatalogSeries();

export function BookShowcase() {
  const [theme, setTheme] = useState<"all" | BookTheme>("all");
  const [series, setSeries] = useState("all");
  const [peekBook, setPeekBook] = useState<Book | null>(null);

  const visibleBooks = useMemo(
    () =>
      publishedBooks.filter((book) => {
        const themeMatch = theme === "all" || book.theme === theme;
        const seriesMatch = series === "all" || book.series === series;
        return themeMatch && seriesMatch;
      }),
    [series, theme],
  );

  return (
    <section id="books" className="scroll-mt-28 py-16 md:py-24">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">Bookshelf</p>
          <h2 className="display-font mt-3 text-3xl text-navy md:text-5xl">
            A growing library of screen-free learning adventures.
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            Browse every published Little Ganeshz Books title. New books join this
            bookshelf as they are released.
          </p>
        </div>

        {seriesFilters.length > 2 ? (
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter books by series">
            {seriesFilters.map((item) => {
              const selected = series === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSeries(item.id)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    selected ? "bg-teal text-white" : "border border-navy/15 bg-white text-navy"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter books by theme">
          {themeFilters.map((item) => {
            const selected = theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTheme(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  selected ? "bg-navy text-white" : "border border-navy/15 bg-white text-navy"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          </div>
          <AmazonStoreSelect id="bookshelf-amazon-store" />
        </div>

        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleBooks.map((book) => (
              <BookCard key={book.slug} book={book} onPeek={setPeekBook} />
            ))}
          </AnimatePresence>
          {theme === "all" && series === "all" ? <ComingSoonCard /> : null}
        </motion.div>
      </div>
      <PeekModal book={peekBook} onClose={() => setPeekBook(null)} />
    </section>
  );
}
