import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { upcomingThemes } from "@/data/catalog";

export function ComingSoonSection() {
  return (
    <section id="coming-soon" className="scroll-mt-28 py-16 md:py-24">
      <div className="section-shell">
        <ScrollReveal>
          <div className="paper-card overflow-hidden rounded-[2rem] p-7 md:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="text-center lg:text-left">
                <BrandLogo size={112} className="mx-auto lg:mx-0" />
                <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-teal">
                  Coming soon
                </p>
                <h2 className="display-font mt-3 text-3xl text-navy md:text-5xl">
                  New learning adventures are in production.
                </h2>
                <p className="mt-4 text-lg leading-8 text-muted">
                  Little Ganeshz Books is preparing upcoming titles for the growing catalog.
                  Parents, teachers, and retailers can use the inquiry form for updates on
                  future releases.
                </p>
                <Link
                  href="/#contact"
                  className="mt-6 inline-flex rounded-full bg-coral-deep px-6 py-3 text-sm font-bold text-white hover:bg-navy"
                >
                  Ask about upcoming books
                </Link>
              </div>

              <div className="grid gap-4">
                {upcomingThemes.map((theme) => (
                  <article key={theme.id} className="rounded-[1.4rem] bg-cream px-5 py-4">
                    <h3 className="display-font text-2xl text-navy">{theme.title}</h3>
                    <p className="mt-2 leading-7 text-muted">{theme.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
