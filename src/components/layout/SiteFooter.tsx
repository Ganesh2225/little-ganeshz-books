import Image from "next/image";
import Link from "next/link";
import { books } from "@/data/books";
import { navLinks, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-navy/10 bg-navy text-white">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.webp"
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 rounded-full bg-cream"
            />
            <div>
              <p className="display-font text-xl">{siteConfig.name}</p>
              <p className="text-sm text-white/75">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            Independent preschool publishing for screen-free pencil practice at home,
            in preschool, during homeschooling, and on the go.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-amber">Explore</h2>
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
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-amber">
            Buy on Amazon US
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {books.map((book) => (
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
