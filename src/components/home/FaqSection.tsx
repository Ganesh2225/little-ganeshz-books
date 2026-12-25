"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { faqItems } from "@/data/faq";

export function FaqSection() {
  const baseId = useId();
  const [openId, setOpenId] = useState<string>(faqItems[0].id);

  return (
    <section id="faq" className="scroll-mt-28 py-16 md:py-24">
      <div className="section-shell">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">FAQ</p>
        <h2 className="display-font mt-3 max-w-3xl text-3xl text-navy md:text-5xl">
          Answers for families, teachers, and booksellers.
        </h2>
        <div className="mt-8 space-y-3">
          {faqItems.map((item) => {
            const expanded = openId === item.id;
            const buttonId = `${baseId}-${item.id}-button`;
            const panelId = `${baseId}-${item.id}-panel`;

            return (
              <article key={item.id} className="paper-card overflow-hidden rounded-[1.4rem]">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-navy"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenId(expanded ? "" : item.id)}
                  >
                    {item.question}
                    <span aria-hidden="true" className="text-teal">
                      {expanded ? "–" : "+"}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <p className="px-5 pb-5 leading-7 text-muted">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
