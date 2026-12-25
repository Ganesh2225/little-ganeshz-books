import { AboutSection } from "@/components/home/AboutSection";
import { BookShowcase } from "@/components/home/BookShowcase";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { LearningProgression } from "@/components/home/LearningProgression";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BookShowcase />
      <LearningProgression />
      <AboutSection />
      <ContactSection />
    </>
  );
}
