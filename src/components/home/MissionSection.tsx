"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const panels = [
  {
    id: "mission",
    label: "Mission",
    title: "Joyful, screen-free pencil practice.",
    body: "Little Ganeshz Books creates early pencil-control workbooks that help ages 3–5 build confidence through tracing, letters, numbers, mazes, and coloring. The work stays playful, tactile, and calm — a quiet table activity instead of another screen.",
  },
  {
    id: "vision",
    label: "Vision",
    title: "A trusted imprint for families and classrooms.",
    body: "We are growing Little Ganeshz Books as an independent children's learning imprint for families, preschools, and educators. The published Pencil Quest titles are the opening catalog: warm character guides, large pages, and a clear path from first strokes to a proud finish. More books are coming soon as the library expands.",
  },
] as const;

export function MissionSection() {
  const [active, setActive] = useState<(typeof panels)[number]["id"]>("mission");
  const current = panels.find((panel) => panel.id === active) ?? panels[0];

  return (
    <section id="mission" className="scroll-mt-28 bg-white/70 py-16 md:py-24">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <ScrollReveal>
          <div className="paper-card rounded-[2rem] p-8 text-center">
            <BrandLogo size={148} className="mx-auto" />
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-teal">
              Little Ganeshz Books
            </p>
            <p className="mt-2 text-muted">Independent preschool publishing</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">
            Mission & Vision
          </p>
          <h2 className="display-font mt-3 text-3xl text-navy md:text-5xl">
            Publishing with a clear purpose for early learners.
          </h2>

          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Mission and vision">
            {panels.map((panel) => {
              const selected = active === panel.id;
              return (
                <button
                  key={panel.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(panel.id)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    selected ? "bg-navy text-white" : "border border-navy/15 bg-white text-navy"
                  }`}
                >
                  {panel.label}
                </button>
              );
            })}
          </div>

          <motion.div
            key={current.id}
            className="paper-card mt-6 rounded-[1.6rem] p-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="display-font text-2xl text-navy">{current.title}</h3>
            <p className="mt-3 text-lg leading-8 text-muted">{current.body}</p>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
