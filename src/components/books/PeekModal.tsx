"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { SmoothImage } from "@/components/ui/SmoothImage";
import type { Book } from "@/data/books";

type PeekModalProps = {
  book: Book | null;
  onClose: () => void;
};

export function PeekModal({ book, onClose }: PeekModalProps) {
  useEffect(() => {
    if (!book) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [book, onClose]);

  return (
    <AnimatePresence>
      {book ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/70 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="peek-title"
            className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-[1.8rem] bg-cream p-5 shadow-2xl"
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                  Peek inside
                </p>
                <h2 id="peek-title" className="display-font text-2xl text-navy">
                  {book.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-navy/15 bg-white px-3 py-2 text-sm font-bold text-navy"
              >
                Close
              </button>
            </div>
            <SmoothImage
              src={book.peek}
              alt={book.peekAlt}
              width={970}
              height={600}
              className="h-auto w-full rounded-2xl"
              sizes="(max-width: 900px) 92vw, 860px"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
