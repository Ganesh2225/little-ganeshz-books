import { AboutSection } from "@/components/home/AboutSection";
import { BookShowcase } from "@/components/home/BookShowcase";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FaqSection } from "@/components/home/FaqSection";
import { Hero } from "@/components/home/Hero";
import { ShippingSection } from "@/components/home/ShippingSection";
import { WhyUsSection } from "@/components/home/WhyUsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqItems } from "@/data/faq";
import { faqJsonLd } from "@/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqItems)} />
      <Hero />
      <BookShowcase />
      <CategoriesSection />
      <ShippingSection />
      <WhyUsSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
