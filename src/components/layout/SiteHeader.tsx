"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { navLinks } from "@/lib/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const currentSection = pathname === "/" ? activeId : "";

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <div
        className={cn(
          "section-shell glass-panel relative z-[60] flex items-center justify-between gap-4 rounded-full px-3 py-2 transition md:px-4",
          scrolled && "shadow-[0_16px_40px_rgba(30,58,95,0.12)]",
        )}
      >
        <Link href="/" className="flex items-center gap-3" aria-label="Little Ganeshz Books home">
          <BrandLogo size={48} preload />
          <span className="hidden sm:block">
            <span className="display-font block text-lg leading-none text-navy">Little Ganeshz</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">Books</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = currentSection === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-2.5 py-2 text-[13px] font-semibold transition",
                  active ? "text-navy" : "text-navy/70 hover:text-navy",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white shadow-sm dark:bg-surface"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/#books"
            className="hidden rounded-full bg-coral-deep px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy md:inline-flex dark:text-[#0B1526] dark:hover:bg-coral-deep dark:hover:text-[#0B1526]"
          >
            Explore the Bookshelf
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-[#1E3A5F] xl:hidden dark:border-white/20 dark:bg-[#162540] dark:text-[#F8FAFC]"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 w-5 bg-[#1E3A5F] transition dark:bg-[#F8FAFC]",
                  open && "translate-y-2 rotate-45",
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-5 bg-[#1E3A5F] transition dark:bg-[#F8FAFC]",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-5 bg-[#1E3A5F] transition dark:bg-[#F8FAFC]",
                  open && "-translate-y-2 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-40 bg-navy/40 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.nav
              className="absolute right-3 top-20 w-[min(22rem,calc(100%-1.5rem))] rounded-[1.8rem] bg-cream p-4 shadow-2xl"
              id="mobile-drawer"
              aria-label="Mobile"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-3 flex items-center gap-3 px-2">
                <BrandLogo size={40} alt="" />
                <p className="display-font text-lg text-navy">Little Ganeshz Books</p>
              </div>
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-2xl px-3 py-3 text-base font-semibold text-navy hover:bg-white focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/#books"
                  className="mt-2 rounded-full bg-coral-deep px-4 py-3 text-center text-sm font-bold text-white focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold dark:text-[#0B1526] dark:hover:bg-coral-deep dark:hover:text-[#0B1526]"
                  onClick={() => setOpen(false)}
                >
                  Explore the Bookshelf
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
