"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { BookCard } from "@/components/books/BookCard";
import { PeekModal } from "@/components/books/PeekModal";
import { bookThemes, books, type Book, type BookTheme } from "@/data/books";

export function BookShowcase() {
  const [theme, setTheme] = useState<"all" | BookTheme>("all");
  const [peekBook, setPeekBook] = useState<Book | null>(null);

  const visibleBooks = useMemo(
    () => (theme === "all" ? books : books.filter((book) => book.theme === theme)),
    [theme],
  );

  return (
    <section id="books" className="scroll-mt-24 py-16 md:py-24">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">The catalog</p>
          <h2 className="display-font mt-3 text-3xl text-navy md:text-5xl">
            Four Pencil Quest adventures, ready for little hands.
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            Every workbook is a 108-page, 8.5&quot; × 11&quot; paperback for ages 3–5, priced at
            $9.99 on Amazon US.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter books by theme">
          {bookThemes.map((item) => {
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

        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleBooks.map((book) => (
              <BookCard key={book.slug} book={book} onPeek={setPeekBook} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <PeekModal book={peekBook} onClose={() => setPeekBook(null)} />
    </section>
  );
}
