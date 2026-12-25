"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { publishingCategories } from "@/data/catalog";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function CategoriesSection() {
  const [active, setActive] = useState(0);
  const current = publishingCategories[active] ?? publishingCategories[0];

  return (
    <section id="categories" className="scroll-mt-28 py-16 md:py-24">
      <div className="section-shell">
        <ScrollReveal>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">
            Publishing categories
          </p>
          <h2 className="display-font mt-3 max-w-3xl text-3xl text-navy md:text-5xl">
            Categories ready for a growing children&apos;s list.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
            These are publishing categories of the Little Ganeshz Books imprint. They
            describe the kinds of early-learning books the house creates, including titles
            still in development.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex max-h-[32rem] flex-col gap-2 overflow-y-auto pr-1">
            {publishingCategories.map((category, index) => {
              const selected = active === index;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`rounded-2xl px-4 py-4 text-left text-sm font-bold transition ${
                    selected
                      ? "bg-navy text-white"
                      : "border border-navy/10 bg-white text-navy hover:border-navy/30"
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>

          <motion.article
            key={current.id}
            className="paper-card rounded-[1.8rem] p-7"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-coral">
              Publishing category
            </p>
            <h3 className="display-font mt-3 text-3xl text-navy">{current.title}</h3>
            <p className="mt-4 text-lg leading-8 text-muted">{current.detail}</p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
