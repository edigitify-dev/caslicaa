import { StaticPageSeo } from "@/components/seo/static-page-seo";
import { createPageMetadata } from "@/lib/seo";
import { seoPages } from "@/config/seo-pages";

export const metadata = createPageMetadata(seoPages[0]);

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
import { getCaseStudies } from "@/lib/data-fetchers";
import { getPublicProducts } from "@/lib/products";
import { toCatalogProducts } from "@/lib/products-shared";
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
  const [clients, savedCaseStudies, products] = await Promise.all([
    getPublicClientLogos(),
    getCaseStudies(),
    getPublicProducts(),
  ]);
  const featuredCaseStudies = savedCaseStudies.slice(0, 3).map((study) => ({
    slug: study.slug,
    title: study.title,
    image: study.image,
    summary: study.summary,
  }));
  return (
    <div className="home-page">
      <StaticPageSeo path="/" />
      <HeroSection />
      <ClientSection clients={clients} />
      <ProductsSection products={toCatalogProducts(products)} />

      <AboutSection />
      <ApplicationsTabsSection />
      <LegacySection />
      {/* <WhyUsSection /> */}
      {/* <Marquee items={marqueeItems} /> */}
      <ApplicationsSection />
      {/* <FacilitySection /> */}
      <CaseStudiesSection caseStudies={featuredCaseStudies} />
      {/* <TestimonialsSection /> */}

      <CtaSection />
    </div>
  );
}
