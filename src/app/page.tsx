import { AboutSection } from "@/components/home/AboutSection";
import { BookShowcase } from "@/components/home/BookShowcase";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { ShippingSection } from "@/components/home/ShippingSection";
import { WhyUsSection } from "@/components/home/WhyUsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BookShowcase />
      <CategoriesSection />
      <ShippingSection />
      <WhyUsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
