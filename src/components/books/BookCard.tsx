"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import type { Book } from "@/data/books";
import { AmazonBuyButton } from "@/components/store/AmazonBuyButton";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type BookCardProps = {
  book: Book;
  onPeek: (book: Book) => void;
};

export function BookCard({ book, onPeek }: BookCardProps) {
  const reducedMotion = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-40, 40], [10, -10]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-40, 40], [-12, 12]), { stiffness: 180, damping: 18 });

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reducedMotion) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.article
      layout
      className="paper-card flex h-full flex-col rounded-[1.8rem] p-5"
      initial={false}
      whileInView={reducedMotion ? undefined : { y: [16, 0] }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
    >
      <div
        className="book-stage mx-auto w-full max-w-[220px]"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <motion.div
          className="book-3d overflow-hidden rounded-[1.3rem] bg-white shadow-lg"
          style={reducedMotion ? undefined : { rotateX, rotateY }}
        >
          <Link href={`/books/${book.slug}`} aria-label={`Open ${book.title} details`}>
            <SmoothImage
              src={book.cover}
              alt={book.coverAlt}
              width={book.coverWidth}
              height={book.coverHeight}
              sizes="(max-width: 640px) 70vw, (max-width: 1280px) 40vw, 220px"
              className="h-auto w-full"
            />
          </Link>
        </motion.div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
          Book {book.seriesNumber}
        </p>
        <span
          className="guide-badge rounded-full border border-transparent px-3 py-1 text-xs font-bold text-navy"
          style={{ ["--guide-soft" as string]: book.accentSoft }}
        >
          Guide: {book.character}
        </span>
      </div>

      <h3 className="display-font mt-3 text-2xl text-navy">{book.title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{book.tagline}</p>
      <p className="mt-3 text-sm font-semibold text-navy">
        {book.pages} pages · {book.trimSize} · Ages {book.ages} · {book.price}
      </p>
      <p className="mt-1 text-xs font-semibold tracking-wide text-muted">ISBN-13 {book.isbn13}</p>

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <Link
          href={`/books/${book.slug}`}
          className="rounded-full border border-navy/15 bg-white px-4 py-2.5 text-sm font-bold text-navy hover:border-navy/40"
        >
          View details
        </Link>
        <button
          type="button"
          onClick={() => onPeek(book)}
          className="rounded-full border border-navy/15 bg-cream px-4 py-2.5 text-sm font-bold text-navy hover:border-navy/40"
        >
          Peek Inside
        </button>
        <AmazonBuyButton asin={book.asin} className="px-4 py-2.5" />
      </div>
    </motion.article>
  );
}
