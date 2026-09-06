import type { Metadata } from "next";
import Image from "next/image";
import {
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
  Sparkles,
  Wrench,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { ProductsCarousel } from "@/components/sections/products-carousel";
import { legacyPrinciples } from "@/config/legacy";
import { siteConfig } from "@/config/site";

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

export default function AboutPage() {
  return (
    <div className="bg-white text-zinc-900 min-h-screen">
      {/* Ultra-Clean Architectural Hero Section */}
      <section className="relative bg-white pt-28 md:pt-36 pb-16 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          {/* Header & Subtitle Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end pb-12 border-b border-zinc-200">
            <div className="lg:col-span-7">
              <Reveal>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.15]">
                  Engineered for decades, not just dispatch.
                </h1>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <p className="text-base md:text-lg font-medium text-zinc-600 leading-relaxed">
                  Casilica applies over four decades of group engineering heritage specifically to precision moisture control and desiccant dehumidification.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Minimalist Live Impact Ticker Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 border-b border-zinc-200 py-8 bg-zinc-50/60 rounded-2xl my-10 px-6">
            <div className="py-2">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <AnimatedCounter value={12} />
                <span className="text-primary">+ Years</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Dedicated Casilica Brand
              </p>
            </div>

            <div className="py-2 sm:pl-6">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <AnimatedCounter value={40} />
                <span className="text-primary">+ Years</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Group Engineering Heritage
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <AnimatedCounter value={2} />
                <span className="text-zinc-900"> Plants</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Pre-Engineered Facilities
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <span>100%</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                In-House Manufacturing
              </p>
            </div>
          </div>

          {/* Full-Width Panoramic Equipment Frame */}
          <Reveal delay={0.15}>
            <div className="relative w-full aspect-[21/9] min-h-[320px] sm:min-h-[420px] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-xl">
              <Image
                src="/new/factory.png"
                alt="Casilica Heavy Industrial Dehumidifier Unit Assembly"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1800px"
              />
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 rounded-full bg-white/90 backdrop-blur-md px-4 py-1.5 border border-zinc-200 shadow-sm text-xs font-bold text-zinc-900">
                Delhi NCR Manufacturing Hub
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Products Showcase Carousel */}
      <ProductsCarousel />

      {/* 3. Timeline & Evolution Stepper Section (Vertical Stepper Layout) */}
      <section className="bg-zinc-50/70 py-16 md:py-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Header */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <Reveal>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Engineering Timeline
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
                  Evolution built on continuous discipline.
                </h2>
                <p className="mt-4 text-sm md:text-base text-zinc-600 leading-relaxed font-medium">
                  From traditional ventilation and coil manufacturing to advanced desiccant rotors and ultra-low dew point systems, our timeline represents steady engineering progress.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-8">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-md">
                  <Image
                    src="/new/ChatGPT Image Sep 5, 2026 at 04_32_49 PM.png"
                    alt="Casilica Precision Systems Assembly Floor"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right Stepper Timeline */}
            <div className="lg:col-span-7 pl-0 lg:pl-6">
              <div className="relative border-l-2 border-zinc-300 ml-4 space-y-10 py-2">
                {companyMilestones.map((m) => (
                  <div key={m.year} className="relative pl-8 group">
                    {/* Circle Dot */}
                    <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-zinc-900 bg-white group-hover:bg-zinc-900 transition-colors" />

                    <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:border-zinc-300">
                      <span className="inline-block px-3 py-1 rounded-md bg-zinc-100 text-xs font-bold text-zinc-900 font-mono mb-2">
                        {m.year}
                      </span>
                      <h3 className="text-lg font-bold text-zinc-900 tracking-tight">
                        {m.title}
                      </h3>
                      <p className="mt-2 text-xs md:text-sm text-zinc-600 font-medium leading-relaxed">
                        {m.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Engineering Principles Matrix (Asymmetric 2x2 Grid) */}
      <section className="bg-white py-16 md:py-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="max-w-3xl mb-12">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Our Operating Ethos
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
                Four principles guiding every unit we design.
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed font-medium">
                Right-sizing, transparent engineering claims, and field-proven reliability over marketing hype.
              </p>
            </Reveal>
          </div>

          {/* 2x2 Asymmetric Grid with Left-Border Accents */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {legacyPrinciples.map((p, idx) => (
              <div
                key={p.title}
                className="bg-zinc-50 border-l-4 border-zinc-900 rounded-r-2xl p-8 border-t border-b border-r border-zinc-200 transition-all duration-300 hover:bg-zinc-100/60"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-zinc-200 text-zinc-900 shadow-sm">
                    <p.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <span className="text-xs font-bold font-mono text-zinc-400">
                    P-0{idx + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-3 text-xs md:text-sm text-zinc-600 font-medium leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Dual Manufacturing Facilities Showcase */}
      <section className="bg-zinc-50/70 py-16 md:py-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="max-w-3xl mb-12">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Factory Infrastructure
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
                Two pre-engineered plants in Delhi NCR.
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed font-medium">
                {siteConfig.facility}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Facility Photo 1 */}
            <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm">
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl border border-zinc-200 mb-6 bg-zinc-100">
                <Image
                  src="/product/IMG_1156.JPG"
                  alt="Industrial Dehumidification Assembly Bay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-zinc-900 tracking-tight">
                  Heavy Structural Fabrication & Sheet Metal
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-500 uppercase">
                  <MapPin className="h-3.5 w-3.5 text-primary" /> NCR Plant 1
                </span>
              </div>
              <p className="mt-2 text-xs text-zinc-600 font-medium leading-relaxed">
                Dedicated CNC punching, double-skin casing fabrication, and automatic powder-coating lines.
              </p>
            </div>

            {/* Facility Photo 2 */}
            <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm">
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl border border-zinc-200 mb-6 bg-zinc-100">
                <Image
                  src="/product/IMG_1296.JPG"
                  alt="Desiccant Rotor & Refrigeration Testing Bay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-zinc-900 tracking-tight">
                  Rotor Integration & Psychrometric Testing
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-500 uppercase">
                  <MapPin className="h-3.5 w-3.5 text-primary" /> NCR Plant 2
                </span>
              </div>
              <p className="mt-2 text-xs text-zinc-600 font-medium leading-relaxed">
                Cleanroom assembly for desiccant rotors, refrigeration circuit brazing, and pre-dispatch testing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Distinct Horizontal Quality Guarantees Bar */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualityGuarantees.map((q) => (
              <div key={q.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-100 border border-zinc-200 text-zinc-900">
                  <q.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">
                    {q.subtitle}
                  </span>
                  <h4 className="text-sm font-bold text-zinc-900 tracking-tight">
                    {q.title}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-600 font-medium">
                    {q.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
