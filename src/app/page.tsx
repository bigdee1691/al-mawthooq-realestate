import { Hero } from "@/components/sections/Hero";
import { SearchBar } from "@/components/sections/SearchBar";
import { FeaturedProperties } from "@/components/sections/FeaturedProperties";
import { Categories } from "@/components/sections/Categories";
import { PopularAreas } from "@/components/sections/PopularAreas";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { StatsSection } from "@/components/sections/StatsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AgentsSection } from "@/components/sections/AgentsSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogSection } from "@/components/sections/BlogSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SearchBar />
      <FeaturedProperties />
      <Categories />
      <PopularAreas />
      <WhyChooseUs />
      <StatsSection />
      <ServicesSection />
      <AgentsSection />
      <Testimonials />
      <BlogSection />
      <CTABanner />
      <FAQSection />
      <ContactSection />
    </>
  );
}
