import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { BookNavLink } from "@/components/books/BookNavLink";
import { AmazonBuyButton } from "@/components/store/AmazonBuyButton";
import { AmazonStoreSelect } from "@/components/store/AmazonStoreSelect";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { getRelatedPublishedBooks } from "@/data/catalog";
import type { Book } from "@/data/books";

export function BookDetail({ book }: { book: Book }) {
  const related = getRelatedPublishedBooks(book.slug);

  return (
    <article className="pb-20 pt-10">
      <div className="section-shell">
        <div className="flex items-center gap-3">
          <BrandLogo size={44} alt="" />
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">
            Pencil Quest Series · Book {book.seriesNumber}
          </p>
        </div>
        <div className="mt-6 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="paper-card overflow-hidden rounded-[1.8rem] p-4">
            <SmoothImage
              src={book.cover}
              alt={book.coverAlt}
              width={book.coverWidth}
              height={book.coverHeight}
              priority
              sizes="(max-width: 1024px) 90vw, 420px"
              className="h-auto w-full rounded-[1.3rem]"
            />
          </div>

          <div>
            <h1 className="display-font text-4xl text-navy md:text-5xl">{book.title}</h1>
            <p className="mt-4 text-lg leading-8 text-muted">{book.subtitle}</p>
            <p className="mt-4 text-base leading-7 text-navy">{book.summary}</p>

            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["ASIN", book.asin],
                ["ISBN-13", book.isbn13],
                ["Pages", `${book.pages}`],
                ["Trim size", book.trimSize],
                ["Ages", book.ages],
                ["Price", `${book.price} USD`],
                ["Format", book.format],
                ["Character guide", book.character],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-white px-4 py-3">
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-teal">{label}</dt>
                  <dd className="mt-1 font-semibold text-navy">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-col gap-4">
              <AmazonStoreSelect id="detail-amazon-store" />
              <div className="flex flex-wrap gap-3">
                <AmazonBuyButton asin={book.asin} title={book.title} />
                <Link
                  href="/#books"
                  className="rounded-full border border-navy/15 bg-white px-5 py-3 text-sm font-bold text-navy"
                >
                  Back to the bookshelf
                </Link>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="display-font text-3xl text-navy">Peek inside</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Real interior pages from {book.title}, including tracing, letters, mazes, and coloring.
          </p>
          <div className="paper-card mt-6 overflow-hidden rounded-[1.8rem] p-3">
            <SmoothImage
              src={book.peek}
              alt={book.peekAlt}
              width={970}
              height={600}
              sizes="(max-width: 1120px) 100vw, 1120px"
              className="h-auto w-full rounded-[1.3rem]"
            />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {book.pagesPreview.map((page) => (
              <figure key={page.src} className="paper-card overflow-hidden rounded-3xl p-3">
                <SmoothImage
                  src={page.src}
                  alt={page.alt}
                  width={206}
                  height={316}
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 240px"
                  className="h-auto w-full rounded-2xl"
                />
                <figcaption className="mt-3 text-sm font-semibold text-navy">{page.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="display-font text-3xl text-navy">Learning skills</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {book.skills.map((skill) => (
              <div key={skill.title} className="paper-card rounded-3xl p-5">
                <h3 className="display-font text-xl text-navy">{skill.title}</h3>
                <p className="mt-2 leading-7 text-muted">{skill.detail}</p>
              </div>
            ))}
          </div>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {book.highlights.map((item) => (
              <li key={item} className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-navy">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="display-font text-3xl text-navy">More from the growing catalog</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((item) => (
              <BookNavLink
                key={item.slug}
                href={`/books/${item.slug}`}
                className="paper-card flex items-center gap-4 rounded-3xl p-4 hover:border-navy/30"
              >
                <SmoothImage
                  src={item.cover}
                  alt=""
                  width={72}
                  height={93}
                  wrapperClassName="h-20 w-auto"
                  className="h-20 w-auto rounded-lg"
                  sizes="72px"
                />
                <span>
                  <span className="block font-bold text-navy">{item.title}</span>
                  <span className="text-sm text-muted">Guide: {item.character}</span>
                </span>
              </BookNavLink>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
