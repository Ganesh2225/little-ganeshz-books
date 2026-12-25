import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";

export default function NotFound() {
  return (
    <section className="section-shell py-24 text-center">
      <BrandLogo size={88} className="mx-auto" />
      <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-teal">Page not found</p>
      <h1 className="display-font mt-3 text-4xl text-navy">This page wandered off the path.</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
        The book or page you asked for is not in the Little Ganeshz Books catalog.
      </p>
      <Link
        href="/#books"
        className="mt-8 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-bold text-white"
      >
        Explore the Bookshelf
      </Link>
    </section>
  );
}
