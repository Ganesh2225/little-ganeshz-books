"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function IntroLoader() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const seen = window.sessionStorage.getItem("lgb-intro-seen");
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem("lgb-intro-seen", "1");
      setVisible(false);
    }, seen ? 0 : 1100);

    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex flex-col items-center gap-4"
          >
            <Image
              src="/images/logo.webp"
              alt=""
              width={112}
              height={112}
              preload
              className="h-28 w-28 rounded-full shadow-lg"
            />
            <p className="display-font text-xl text-navy">Little Ganeshz Books</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
