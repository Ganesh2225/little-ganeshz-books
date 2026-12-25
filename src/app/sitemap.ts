import type { MetadataRoute } from "next";
import { books } from "@/data/books";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...books.map((book) => ({
      url: `${siteConfig.url}/books/${book.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
