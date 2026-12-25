import { publishedBooks } from "@/data/catalog";
import type { Book } from "@/data/books";
import { siteConfig } from "@/lib/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.webp`,
    description: siteConfig.description,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function bookJsonLd(book: Book) {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    alternateName: book.subtitle,
    isbn: book.isbn13,
    identifier: [
      {
        "@type": "PropertyValue",
        propertyID: "ISBN-13",
        value: book.isbn13,
      },
      {
        "@type": "PropertyValue",
        propertyID: "ASIN",
        value: book.asin,
      },
    ],
    sku: book.asin,
    bookFormat: "https://schema.org/Paperback",
    numberOfPages: book.pages,
    inLanguage: "en-US",
    genre: "Children's educational activity book",
    audience: {
      "@type": "PeopleAudience",
      suggestedMinAge: 3,
      suggestedMaxAge: 5,
    },
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    image: `${siteConfig.url}${book.cover}`,
    url: `${siteConfig.url}/books/${book.slug}`,
    description: book.summary,
    offers: {
      "@type": "Offer",
      price: "9.99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: book.amazonUrl,
    },
  };
}

export function faqJsonLd(
  items: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function catalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.seriesName} by ${siteConfig.name}`,
    itemListElement: publishedBooks.map((book, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteConfig.url}/books/${book.slug}`,
      name: book.title,
    })),
  };
}
