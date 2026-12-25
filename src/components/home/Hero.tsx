"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { books } from "@/data/books";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const badges = ["108 Big Pages", "Ages 3–5", "Screen-Free Learning", "$9.99 on Amazon"];

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(".hero-orb", {
        y: 18,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4,
      });

      gsap.utils.toArray<HTMLElement>(".hero-book").forEach((el, index) => {
        gsap.set(el, { rotation: index % 2 === 0 ? -6 : 6 });
      });

      gsap.to(".hero-book", {
        y: -10,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.25,
      });
    }, stage);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
      <div ref={stageRef} className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.p
            className="text-sm font-bold uppercase tracking-[0.2em] text-teal"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Pencil Quest Series
          </motion.p>
          <motion.h1
            className="display-font mt-4 max-w-xl text-4xl leading-tight text-navy md:text-6xl"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Screen-free pencil practice for curious preschool minds.
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl text-lg leading-8 text-muted"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
          >
            Little Ganeshz Books publishes warm, large-format workbooks that help ages 3–5
            build pencil control, letters, numbers, and quiet confidence — one page at a time.
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap gap-3"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
          >
            <Link
              href="/#books"
              className="rounded-full bg-orange-deep px-6 py-3 text-sm font-bold text-white hover:bg-navy"
            >
              Explore Books
            </Link>
            <Link
              href="/#inside"
              className="rounded-full border border-navy/15 bg-white px-6 py-3 text-sm font-bold text-navy hover:border-navy/40"
            >
              See the learning path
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

        <div className="book-stage relative mx-auto h-[540px] w-full max-w-[540px] md:h-[640px]">
          <div className="hero-orb absolute left-6 top-8 h-24 w-24 rounded-full bg-amber/30 blur-2xl" />
          <div className="hero-orb absolute bottom-10 right-4 h-28 w-28 rounded-full bg-teal/25 blur-2xl" />
          {books.map((book, index) => (
            <Link
              key={book.slug}
              href={`/books/${book.slug}`}
              className="hero-book absolute block overflow-hidden rounded-[1.4rem] border border-white/70 bg-white shadow-xl"
              style={{
                width: "44%",
                left: `${index % 2 === 0 ? 3 : 53}%`,
                top: `${index < 2 ? 1 : 51}%`,
                zIndex: 10 + index,
              }}
              aria-label={`View ${book.title}`}
            >
              <Image
                src={book.cover}
                alt={book.coverAlt}
                width={book.coverWidth}
                height={book.coverHeight}
                preload={index === 0}
                sizes="(max-width: 768px) 46vw, 220px"
                className="h-auto w-full"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
