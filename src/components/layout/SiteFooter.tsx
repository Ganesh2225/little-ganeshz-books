import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { publishedBooks } from "@/data/catalog";
import { navLinks, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-navy/10 bg-navy text-white">
      <div className="section-shell grid gap-10 py-14 md:grid-cols-2 xl:grid-cols-[1.3fr_0.9fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo size={64} alt="Little Ganeshz Books emblem" />
            <div>
              <p className="display-font text-2xl">{siteConfig.name}</p>
              <p className="text-sm text-white/75">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            A growing independent children&apos;s imprint for screen-free pencil practice at home,
            in preschool, during homeschooling, and on the go. More books are coming soon.
          </p>
          <p className="mt-4 text-sm font-semibold text-gold">{siteConfig.socialHandle}</p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gold">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/80 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gold">
            Published titles on Amazon US
          </h2>
          <ul className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1 text-sm">
            {publishedBooks.map((book) => (
              <li key={book.slug}>
                <a
                  href={book.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white"
                >
                  {book.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-3 py-5 text-xs leading-5 text-white/65 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Little Ganeshz Books. All rights reserved.</p>
          <p>
            Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.
            Purchase links open Amazon US in a new tab.
          </p>
        </div>
      </div>
    </footer>
  );
}
