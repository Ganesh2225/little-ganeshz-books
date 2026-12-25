"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    step: "01",
    title: "Pencil Control",
    detail: "Lines, curves, and theme paths that train a steady preschool grip.",
  },
  {
    step: "02",
    title: "Letters A–Z",
    detail: "Uppercase and lowercase tracing with big starting dots and friendly guides.",
  },
  {
    step: "03",
    title: "Numbers 1–20",
    detail: "Counting and number tracing sized for little hands and short attention spans.",
  },
  {
    step: "04",
    title: "Mazes & Coloring",
    detail: "Playful mazes and coloring pages that reward focus after tracing practice.",
  },
  {
    step: "05",
    title: "Completion Certificate",
    detail: "A proud finish that celebrates the child’s screen-free work.",
  },
];

export function LearningProgression() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".progress-step", {
        autoAlpha: 0,
        y: 28,
        stagger: 0.12,
        duration: 0.6,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
        },
      });

      gsap.fromTo(
        ".progress-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "bottom 60%",
            scrub: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="inside" ref={sectionRef} className="scroll-mt-24 bg-white/70 py-16 md:py-24">
      <div className="section-shell">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal">Inside the series</p>
          <h2 className="display-font mt-3 text-3xl text-navy md:text-5xl">
            A 108-page path from first strokes to a proud finish.
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            Each Pencil Quest book follows the same gentle progression, so parents and teachers
            always know what comes next.
          </p>
        </div>

        <div className="relative mt-10">
          <div className="progress-line absolute left-0 top-8 hidden h-1 w-full origin-left rounded-full bg-amber md:block" />
          <ol className="grid gap-4 md:grid-cols-5">
            {steps.map((item) => (
              <li key={item.step} className="progress-step paper-card relative rounded-3xl p-5">
                <p className="text-sm font-bold text-orange-deep">{item.step}</p>
                <h3 className="display-font mt-2 text-xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
