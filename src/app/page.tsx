import { AboutSection } from "@/components/sections/about-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FacilitySection } from "@/components/sections/facility-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProductsSection } from "@/components/sections/products-section";
import { ApplicationsSection } from "@/components/sections/applications-section";
import { ApplicationsTabsSection } from "@/components/sections/applications-tabs-section";
import { ClientSection } from "@/components/sections/client-section";
import { LegacySection } from "@/components/sections/legacy-section";
import { WhyUsSection } from "@/components/sections/why-us-section";
import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { getPublicClientLogos } from "@/lib/clients";
// import { Marquee } from "@/components/ui/marquee";

const marqueeItems = [
  "Dehumidification Systems",
  "Air Cooling Equipment",
  "Air-Conditioning Systems",
  "Engineered Solutions",
  "R&D Driven Efficiency",
];

// The homepage contains dashboard-managed content and should always read its
// latest published values from the database.
export const dynamic = "force-dynamic";

export default async function Home() {
  const clients = await getPublicClientLogos();
  return (
    <>
      <HeroSection />
      <ApplicationsSection />
      <AboutSection />
      <ApplicationsTabsSection />
      <LegacySection />
      {/* <WhyUsSection /> */}
      {/* <Marquee items={marqueeItems} /> */}
      <ProductsSection />
      {/* <FacilitySection /> */}
      <CaseStudiesSection />
      {/* <TestimonialsSection /> */}
      <ClientSection clients={clients} />
      <CtaSection />
    </>
  );
}
