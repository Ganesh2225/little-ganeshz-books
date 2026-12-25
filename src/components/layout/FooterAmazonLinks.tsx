"use client";

import { useAmazonStore } from "@/components/store/AmazonStoreProvider";
import { publishedBooks } from "@/data/catalog";
import { getAmazonMarketplaceUrl } from "@/data/marketplaces";

export function FooterAmazonLinks() {
  const { store } = useAmazonStore();

  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gold">
        Published titles on Amazon {store.country}
      </h2>
      <ul className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1 text-sm">
        {publishedBooks.map((book) => (
          <li key={book.slug}>
            <a
              href={getAmazonMarketplaceUrl(book.asin, store.id)}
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
  );
}
