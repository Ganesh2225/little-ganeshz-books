import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookDetail } from "@/components/books/BookDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublishedBookBySlug, publishedBooks } from "@/data/catalog";
import { bookJsonLd } from "@/lib/jsonld";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return publishedBooks.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/books/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const book = getPublishedBookBySlug(slug);

  if (!book) {
    return { title: "Book not found" };
  }

  const description = `${book.subtitle}. ${book.pages} pages, ages ${book.ages}, ${book.price} on Amazon US.`;

  return {
    title: book.title,
    description,
    alternates: {
      canonical: `/books/${book.slug}`,
    },
    openGraph: {
      type: "website",
      title: `${book.title} | ${siteConfig.name}`,
      description: book.subtitle,
      url: `/books/${book.slug}`,
      images: [
        {
          url: book.cover,
          width: book.coverWidth,
          height: book.coverHeight,
          alt: book.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${book.title} | ${siteConfig.name}`,
      description: book.subtitle,
      images: [book.cover],
    },
  };
}

export default async function BookPage({ params }: PageProps<"/books/[slug]">) {
  const { slug } = await params;
  const book = getPublishedBookBySlug(slug);

  if (!book) {
    notFound();
  }

  return (
    <>
      <JsonLd data={bookJsonLd(book)} />
      <BookDetail book={book} />
    </>
  );
}
