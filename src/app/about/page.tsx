import { CmsText, CmsImage as Image } from "@/components/cms/content";

import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Factory,
  Hourglass,
  Layers,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AboutHero } from "@/components/sections/about-hero";
import { AboutGallery } from "@/components/sections/about-gallery";
import { ProductsCarousel } from "@/components/sections/products-carousel";
import { legacyPrinciples } from "@/config/legacy";
import { siteConfig } from "@/config/site";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.name}`,
  description:
    "Casilica is backed by over four decades of air-treatment engineering heritage. Learn about our manufacturing roots, engineering principles, facilities, and product portfolio.",
};

const companyMilestones = [
  {
    year: "1980s",
    title: "Promoter Group Heritage",
    description:
      "Foundational roots in industrial air conditioning, coil manufacturing, and heavy ventilation systems across North India.",
  },
  {
    year: "2012",
    title: "Casilica Incorporation",
    description:
      "Establishment of Casilica as a specialized brand focusing strictly on desiccant dehumidification and moisture control.",
  },
  {
    year: "2018",
    title: "Second Plant Expansion",
    description:
      "Commissioned our second pre-engineered facility in Delhi NCR with automated CNC sheet metal machinery.",
  },
  {
    year: "2024+",
    title: "Next-Gen Low-Energy Systems",
    description:
      "Pioneered ultra-low dew point systems for Li-ion battery dry rooms, pharmaceutical cleanrooms, and food processing.",
  },
];

const qualityGuarantees = [
  {
    icon: BadgeCheck,
    title: "AHRI Certified Performance",
    subtitle: "Cooling Coils",
    text: "Independently verified thermal data.",
  },
  {
    icon: ClipboardCheck,
    title: "Multi-Stage Shop Testing",
    subtitle: "Quality Control",
    text: "Strict pre-dispatch verification.",
  },
  {
    icon: Wrench,
    title: "Preventive AMC Coverage",
    subtitle: "Aftercare",
    text: "Long-term operation reliability.",
  },
  {
    icon: Clock,
    title: "48-Hour Service Response",
    subtitle: "Field Support",
    text: "Local spares stock & SLA response.",
  },
];

// Per-card visuals + links for the principles section (matched by index to legacyPrinciples)
const principleCards = [
  { image: "/about/img1.png", href: "/contact", featured: false },
  { image: "/about/img2.png", href: "/contact", featured: true },
  { image: "/about/img3.png", href: "/contact", featured: false },
  { image: "/about/img4.png", href: "/contact", featured: false },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <AboutHero />

      {/* 2. Products Showcase Carousel */}
      <ProductsCarousel />

      {/* 3. Timeline & Evolution Stepper Section (Vertical Stepper Layout) */}
      <section className="border-b border-zinc-200 bg-zinc-50/70 py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Header */}
            <div className="lg:sticky lg:top-32 lg:col-span-5">
              <Reveal>
                <h2 className="mt-2 text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl">
                  <CmsText>Evolution built on continuous discipline.</CmsText>
                </h2>
                <p className="mt-4 text-sm leading-relaxed font-medium text-zinc-600 md:text-base">
                  <CmsText>
                    From traditional ventilation and coil manufacturing to
                    advanced desiccant rotors and ultra-low dew point systems,
                    our timeline represents steady engineering progress.
                  </CmsText>
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-8">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-md">
                  <Image
                    src="/caseStudies/glass.png"
                    alt="Casilica Precision Systems Assembly Floor"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right Stepper Timeline */}
            <div className="pl-0 lg:col-span-7 lg:pl-6">
              <div className="relative ml-4 space-y-10 border-l-2 border-zinc-300 py-2">
                {companyMilestones.map((m) => (
                  <div key={m.year} className="group relative pl-8">
                    {/* Circle Dot */}
                    <div className="absolute top-1.5 -left-[9px] h-4 w-4 rounded-full border-2 border-zinc-900 bg-white transition-colors group-hover:bg-zinc-900" />

                    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 group-hover:border-zinc-300 group-hover:shadow-md">
                      <span className="mb-2 inline-block rounded-md bg-zinc-100 px-3 py-1 font-mono text-xs font-bold text-zinc-900">
                        <CmsText>{m.year}</CmsText>
                      </span>
                      <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                        <CmsText>{m.title}</CmsText>
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed font-medium text-zinc-600 md:text-sm">
                        <CmsText>{m.description}</CmsText>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Engineering Principles — image cards (2x2) */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white via-emerald-50/30 to-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="mb-12 max-w-3xl">
            <Reveal>
              <h2 className="mt-6 text-4xl leading-[1.08] font-normal tracking-tight text-zinc-900 sm:text-5xl md:text-6xl">
                <CmsText>Four principles guiding</CmsText>
                <br />
                <span className="font-bold text-[#24493d]">
                  <CmsText>every unit we design.</CmsText>
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-zinc-600">
                <CmsText>
                  Right-sizing, transparent engineering claims, and field-proven
                  reliability over marketing hype.
                </CmsText>
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {legacyPrinciples.map((p, idx) => {
              const card = principleCards[idx] ?? principleCards[0];
              const dark = card.featured;

              return (
                <Reveal key={p.title} delay={idx * 0.08} className="h-full">
                  <div
                    className={`group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-2xl border shadow-[0_8px_30px_-12px_rgba(20,50,40,0.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(20,50,40,0.35)] sm:block sm:min-h-[330px] ${
                      dark
                        ? "border-[#1f3d33] bg-[#264a3e] text-white"
                        : "border-zinc-200 bg-[#f6f8f6] text-zinc-900"
                    }`}
                  >
                    {/* Text side */}
                    <div className="relative z-10 flex h-full flex-col p-7 sm:w-[58%] md:p-8">
                      {/* Number */}
                      <div className="w-fit">
                        <span
                          className={`font-mono text-xs ${
                            dark ? "text-white/70" : "text-zinc-500"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`mt-1 block h-px w-5 ${
                            dark ? "bg-white/50" : "bg-zinc-400"
                          }`}
                        />
                      </div>

                      {/* Icon tile */}
                      <div
                        className={`mt-5 flex h-12 w-12 items-center justify-center rounded-xl ${
                          dark
                            ? "bg-[#1b362d] text-white"
                            : "bg-emerald-100/70 text-[#24493d]"
                        }`}
                      >
                        <p.icon className="h-5 w-5" strokeWidth={1.6} />
                      </div>

                      <h3
                        className={`mt-5 text-xl font-bold tracking-tight md:text-2xl ${
                          dark ? "text-white" : "text-zinc-900"
                        }`}
                      >
                        <CmsText>{p.title}</CmsText>
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          dark ? "text-white/75" : "text-zinc-600"
                        }`}
                      >
                        <CmsText>{p.description}</CmsText>
                      </p>

                      {/* Learn more */}
                      <Link
                        href={card.href}
                        className={`mt-auto inline-flex w-fit items-center gap-2 border-b pt-5 pb-1 text-sm font-medium transition-colors ${
                          dark
                            ? "border-white/40 text-white hover:border-white"
                            : "border-zinc-400 text-[#24493d] hover:border-[#24493d]"
                        }`}
                      >
                        <CmsText>Learn more</CmsText>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      </Link>
                    </div>

                    {/* Image side — fades into the card */}
                    <div className="pointer-events-none relative h-48 w-full [mask-image:linear-gradient(to_bottom,transparent,black_35%)] sm:absolute sm:inset-y-0 sm:right-0 sm:h-auto sm:w-[56%] sm:[mask-image:linear-gradient(to_right,transparent,black_30%)]">
                      <Image
                        src={card.image}
                        alt={p.title}
                        fill
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 30vw"
                      />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Dual Manufacturing Facilities Showcase */}
      <section className="border-b border-zinc-200 bg-zinc-50/70 py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="mb-12 max-w-3xl">
            <Reveal>
              <h2 className="mt-2 text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl">
                <CmsText>Two pre-engineered plants in Delhi NCR.</CmsText>
              </h2>
              <p className="mt-3 text-base leading-relaxed font-medium text-zinc-600">
                <CmsText>{siteConfig.facility}</CmsText>
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            {/* Facility Photo 1 */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
                <Image
                  src="/product/IMG_1156.png"
                  alt="Industrial Dehumidification Assembly Bay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                  <CmsText>NCR Plant 1</CmsText>
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed font-medium text-zinc-600">
                <CmsText>
                  Dedicated CNC punching, double-skin casing fabrication, and
                  automatic powder-coating lines.
                </CmsText>
              </p>
            </div>

            {/* Facility Photo 2 */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
                <Image
                  src="/product/IMG_1296.png"
                  alt="Desiccant Rotor & Refrigeration Testing Bay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                  <CmsText>NCR Plant 2</CmsText>
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed font-medium text-zinc-600">
                <CmsText>
                  Cleanroom assembly for desiccant rotors, refrigeration circuit
                  brazing, and pre-dispatch testing.
                </CmsText>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Distinct Horizontal Quality Guarantees Bar */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {qualityGuarantees.map((q) => (
              <div key={q.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 text-zinc-900">
                  <q.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <span className="text-primary block text-[10px] font-bold tracking-wider uppercase">
                    <CmsText>{q.subtitle}</CmsText>
                  </span>
                  <h4 className="text-sm font-bold tracking-tight text-zinc-900">
                    <CmsText>{q.title}</CmsText>
                  </h4>
                  <p className="mt-1 text-xs font-medium text-zinc-600">
                    <CmsText>{q.text}</CmsText>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Gallery */}
      <AboutGallery />

      {/* CTA */}
      <CtaSection />
    </div>
  );
}
