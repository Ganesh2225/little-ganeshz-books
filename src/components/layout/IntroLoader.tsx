"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function IntroLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return;
    }

    const seen = window.sessionStorage.getItem("lgb-intro-seen");
    if (seen) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setVisible(true);
    });
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem("lgb-intro-seen", "1");
      setVisible(false);
    }, 1200);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[85] flex items-center justify-center bg-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <BrandLogo size={120} preload alt="" />
            <p className="display-font text-2xl text-navy">Little Ganeshz Books</p>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">
              Pencil Quest Series
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
