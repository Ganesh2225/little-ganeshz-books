"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Pencil Control",
    detail: "Lines, curves, and theme paths that train a steady preschool grip.",
  },
  {
    step: "02",
    title: "Letters A–Z",
    detail: "Uppercase and lowercase tracing with big starting dots and friendly guides.",
  },
  {
    step: "03",
    title: "Numbers 1–20",
    detail: "Counting and number tracing sized for little hands and short attention spans.",
  },
  {
    step: "04",
    title: "Mazes & Coloring",
    detail: "Playful mazes and coloring pages that reward focus after tracing practice.",
  },
  {
    step: "05",
    title: "Completion Certificate",
    detail: "A proud finish that celebrates the child’s screen-free work.",
  },
];

export function LearningProgression() {
  return (
    <div id="inside" className="section-shell scroll-mt-28">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">Inside the series</p>
        <h3 className="display-font mt-3 text-3xl text-navy md:text-4xl">
          A 108-page path from first strokes to a proud finish.
        </h3>
        <p className="mt-4 text-lg leading-8 text-muted">
          Each Pencil Quest book follows the same gentle progression, so parents and teachers
          always know what comes next.
        </p>
      </div>

      <ol className="mt-10 grid gap-4 md:grid-cols-5">
        {steps.map((item, index) => (
          <motion.li
            key={item.step}
            className="paper-card relative rounded-3xl p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
          >
            <p className="text-sm font-bold text-coral-deep">{item.step}</p>
            <h4 className="display-font mt-2 text-xl text-navy">{item.title}</h4>
            <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
