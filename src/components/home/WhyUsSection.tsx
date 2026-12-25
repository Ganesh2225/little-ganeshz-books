"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const reasons = [
  {
    title: "100% screen-free focus",
    detail: "Pencil Quest books are paper workbooks for quiet practice at a table, not an app.",
  },
  {
    title: "Progressive skill scaffolding",
    detail: "Each book moves from lines and curves to letters, numbers, mazes, and coloring.",
  },
  {
    title: "Preschool-friendly large format",
    detail: "Every title is an 8.5\" × 11\" paperback with 108 pages and room for little hands.",
  },
  {
    title: "Memorable character guides",
    detail: "Published guides such as Tug, Pip, Ollie, and Astro keep each theme warm, specific, and easy to return to.",
  },
  {
    title: "Consistent print quality",
    detail: "The series shares the same large-format paperback craft, clear tracing guides, and finish certificate.",
  },
  {
    title: "Made for home and preschool",
    detail: "Parents, homeschool families, and educators can use the same gentle learning path.",
  },
] as const;

export function WhyUsSection() {
  return (
    <section id="why-us" className="scroll-mt-28 bg-white/70 py-16 md:py-24">
      <div className="section-shell">
        <ScrollReveal>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">Why choose us</p>
          <h2 className="display-font mt-3 max-w-3xl text-3xl text-navy md:text-5xl">
            Why parents and teachers choose Little Ganeshz Books.
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason, index) => (
            <motion.article
              key={reason.title}
              className="paper-card rounded-[1.6rem] p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-coral">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="display-font mt-3 text-2xl text-navy">{reason.title}</h3>
              <p className="mt-3 leading-7 text-muted">{reason.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
