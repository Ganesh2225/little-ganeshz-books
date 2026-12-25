import { BrandLogo } from "@/components/brand/BrandLogo";
import { LearningProgression } from "@/components/home/LearningProgression";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28 py-16 md:py-24">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <ScrollReveal>
          <div className="paper-card mx-auto max-w-sm rounded-[2rem] p-8 text-center">
            <BrandLogo
              size={176}
              className="mx-auto"
              alt="Little Ganeshz Books logo with a blue elephant holding a pencil"
            />
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.16em] text-teal">
              Independent imprint
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">About us</p>
          <h2 className="display-font mt-3 text-3xl text-navy md:text-5xl">
            Crafted with care for curious preschool minds.
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-8 text-muted">
            <p>
              Little Ganeshz Books is an independent children&apos;s educational publishing
              imprint. We make screen-free pencil-practice workbooks for ages 3–5, with large
              pages, clear starting dots, and friendly character guides.
            </p>
            <p>
              The Pencil Quest series is designed for real family and classroom rhythms:
              a quiet table at home, a preschool center, a homeschool morning, or a travel bag.
              Each book stays playful while building the fine-motor confidence children need
              before kindergarten writing.
            </p>
            <p>
              Published guides such as Tug, Pip, Ollie, and Astro keep the practice warm and
              specific, so children want to turn the next page. The catalog is growing, and
              more books are coming soon.
            </p>
          </div>
        </ScrollReveal>
      </div>

      <div className="mt-16">
        <LearningProgression />
      </div>
    </section>
  );
}
