"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { publishedBooks } from "@/data/catalog";

const badges = ["Growing catalog", "Screen-Free Learning", "Preschool workbooks"];
const headline = ["Joyful,", "screen-free", "pencil practice", "for ages 3–5."];

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 18 });
  const orbX = useTransform(springX, [-40, 40], [-18, 18]);
  const orbY = useTransform(springY, [-40, 40], [-14, 14]);
  const bookX = useTransform(springX, [-40, 40], [10, -10]);
  const bookY = useTransform(springY, [-40, 40], [8, -8]);

  function handleMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(((event.clientX - rect.left) / rect.width) * 80 - 40);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 80 - 40);
  }

  function handleLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      className="relative overflow-hidden pb-16 pt-8 md:pb-24 md:pt-12"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="pointer-events-none absolute inset-0 grain" aria-hidden="true" />
      <motion.div
        className="hero-orb pointer-events-none absolute -left-10 top-10 h-48 w-48 rounded-full bg-gold/30 blur-3xl"
        style={{ x: orbX, y: orbY }}
        animate={{ y: [0, 18, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="hero-orb pointer-events-none absolute right-0 top-24 h-56 w-56 rounded-full bg-teal/25 blur-3xl"
        style={{ x: orbX, y: orbY }}
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="hero-orb pointer-events-none absolute bottom-8 left-1/3 h-40 w-40 rounded-full bg-coral/20 blur-3xl"
        animate={{ x: [0, 16, 0], y: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.p
            className="text-sm font-bold uppercase tracking-[0.2em] text-teal"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            Growing independent children&apos;s imprint
          </motion.p>

          <h1 className="display-font mt-4 max-w-xl text-4xl leading-[1.08] text-navy md:text-6xl">
            {headline.map((line, index) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 + index * 0.08 }}
              >
                {line === "screen-free" ? (
                  <span className="relative inline-block">
                    <span className="relative z-10">{line}</span>
                    <span className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-full bg-gold/50 md:h-4" />
                  </span>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-5 max-w-xl text-lg leading-8 text-muted"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
          >
            Little Ganeshz Books is a growing publishing house for large-format preschool
            workbooks. The catalog helps little hands build pencil control, letters, numbers,
            and quiet confidence — with more books coming soon.
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link
              href="/#books"
              className="rounded-full bg-coral-deep px-6 py-3 text-sm font-bold text-white hover:bg-navy"
            >
              Explore the Bookshelf
            </Link>
            <Link
              href="/#contact"
              className="rounded-full border border-navy/15 bg-white px-6 py-3 text-sm font-bold text-navy hover:border-navy/40"
            >
              Business Inquiries
            </Link>
          </motion.div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {badges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-navy/10 bg-white px-3 py-1.5 text-xs font-bold text-navy"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <motion.div className="relative" style={{ x: bookX, y: bookY }}>
          <div className="book-stage grid max-h-[640px] grid-cols-2 gap-4 overflow-y-auto pr-1">
            {publishedBooks.map((book, index) => (
              <motion.div
                key={book.slug}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3.2 + (index % 4) * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (index % 4) * 0.12,
                }}
              >
                <Link
                  href={`/books/${book.slug}`}
                  className="block overflow-hidden rounded-[1.4rem] border border-white/70 bg-white shadow-xl"
                  aria-label={`View ${book.title}`}
                >
                  <SmoothImage
                    src={book.cover}
                    alt={book.coverAlt}
                    width={book.coverWidth}
                    height={book.coverHeight}
                    priority
                    sizes="(max-width: 768px) 46vw, 220px"
                    className="h-auto w-full"
                  />
                </Link>
              </motion.div>
            ))}
          </div>
          <p className="mt-3 text-center text-sm font-semibold text-muted">
            Published titles from a growing catalog
          </p>
        </motion.div>
      </div>
    </section>
  );
}
