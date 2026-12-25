import { AboutSection } from "@/components/home/AboutSection";
import { BookShowcase } from "@/components/home/BookShowcase";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { ComingSoonSection } from "@/components/home/ComingSoonSection";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { MissionSection } from "@/components/home/MissionSection";
import { WhyUsSection } from "@/components/home/WhyUsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BookShowcase />
      <ComingSoonSection />
      <MissionSection />
      <CategoriesSection />
      <WhyUsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
