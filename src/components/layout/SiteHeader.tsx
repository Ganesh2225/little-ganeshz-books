"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition",
        scrolled
          ? "border-navy/10 bg-cream/90 shadow-sm backdrop-blur-md"
          : "border-transparent bg-cream/70 backdrop-blur-sm",
      )}
    >
      <div className="section-shell flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="Little Ganeshz Books home">
          <Image
            src="/images/logo.webp"
            alt="Little Ganeshz Books logo"
            width={52}
            height={52}
            className="h-12 w-12 rounded-full"
            preload
          />
          <span className="hidden sm:block">
            <span className="display-font block text-lg leading-none text-navy">
              Little Ganeshz
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal">
              Books
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-navy/80 transition hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#books"
            className="hidden rounded-full bg-orange-deep px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy sm:inline-flex"
          >
            Explore Books
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span className={cn("h-0.5 w-5 bg-navy transition", open && "translate-y-2 rotate-45")} />
              <span className={cn("h-0.5 w-5 bg-navy transition", open && "opacity-0")} />
              <span className={cn("h-0.5 w-5 bg-navy transition", open && "-translate-y-2 -rotate-45")} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-drawer"
            className="border-t border-navy/10 bg-cream lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="section-shell flex flex-col gap-2 py-4" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl px-3 py-3 text-base font-semibold text-navy hover:bg-white"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#books"
                className="mt-2 rounded-full bg-orange-deep px-4 py-3 text-center text-sm font-bold text-white"
                onClick={() => setOpen(false)}
              >
                Explore Books
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
