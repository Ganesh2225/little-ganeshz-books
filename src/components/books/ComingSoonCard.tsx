import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function ComingSoonCard() {
  return (
    <article className="paper-card flex h-full min-h-[28rem] flex-col items-center justify-center rounded-[1.8rem] border-dashed bg-cream/80 p-8 text-center">
      <BrandLogo size={84} alt="" />
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-teal">
        Growing library
      </p>
      <h3 className="display-font mt-3 text-3xl text-navy">More Books Coming Soon</h3>
      <p className="mt-3 max-w-sm text-sm leading-7 text-muted">
        New Little Ganeshz Books titles will join this bookshelf as they are published.
      </p>
      <Link
        href="/#contact"
        className="mt-5 rounded-full border border-navy/15 bg-white px-4 py-2.5 text-sm font-bold text-navy hover:border-navy/40"
      >
        Ask about upcoming books
      </Link>
    </article>
  );
}
