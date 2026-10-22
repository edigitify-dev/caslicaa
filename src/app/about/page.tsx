
import { CmsText, CmsImage as Image } from "@/components/cms/content";



import type { Metadata } from "next";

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
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Ultra-Clean Architectural Hero Section */}
      <section className="relative border-b border-zinc-200 bg-white pt-24 pb-16 md:pt-36">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          {/* Header & Subtitle Grid */}
          <div className="grid grid-cols-1 items-end gap-8 border-b border-zinc-200 pb-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
                  <CmsText>Engineered for decades, not just dispatch.</CmsText>
                </h1>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <p className="text-base leading-relaxed font-medium text-zinc-600 md:text-lg">
                  <CmsText>
                    Casilica applies over four decades of group engineering
                    heritage specifically to precision moisture control and
                    desiccant dehumidification.
                  </CmsText>
                </p>
              </Reveal>
            </div>
          </div>

          {/* Minimalist Live Impact Ticker Bar */}
          <div className="my-10 grid grid-cols-2 gap-6 divide-y divide-zinc-200 rounded-2xl border-b border-zinc-200 bg-zinc-50/60 px-6 py-8 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            <div className="py-2">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <AnimatedCounter value={12} />
                <span className="text-primary">
                  <CmsText>+ Years</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Dedicated Casilica Brand</CmsText>
              </p>
            </div>

            <div className="py-2 sm:pl-6">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <AnimatedCounter value={40} />
                <span className="text-primary">
                  <CmsText>+ Years</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Group Engineering Heritage</CmsText>
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <AnimatedCounter value={2} />
                <span className="text-zinc-900">
                  <CmsText> Plants</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Pre-Engineered Facilities</CmsText>
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <span>
                  <CmsText>100%</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>In-House Manufacturing</CmsText>
              </p>
            </div>
          </div>

          {/* Full-Width Panoramic Equipment Frame */}
          <Reveal delay={0.15}>
            <div className="relative aspect-[21/9] min-h-[320px] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-xl sm:min-h-[420px]">
              <Image
                src="/new/factory.png"
                alt="Casilica Heavy Industrial Dehumidifier Unit Assembly"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1800px"
              />
              <div className="absolute top-4 left-4 rounded-full border border-zinc-200 bg-white/90 px-4 py-1.5 text-xs font-bold text-zinc-900 shadow-sm backdrop-blur-md sm:top-6 sm:left-6">
                <CmsText>Delhi NCR Manufacturing Hub</CmsText>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Products Showcase Carousel */}
      <ProductsCarousel />

      {/* 3. Timeline & Evolution Stepper Section (Vertical Stepper Layout) */}
      <section className="border-b border-zinc-200 bg-zinc-50/70 py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Header */}
            <div className="lg:sticky lg:top-32 lg:col-span-5">
              <Reveal>
                <span className="text-primary text-xs font-bold tracking-widest uppercase">
                  <CmsText>Engineering Timeline</CmsText>
                </span>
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
                    src="/new/glass.png"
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

      {/* 4. Engineering Principles Matrix (Asymmetric 2x2 Grid) */}
      <section className="border-b border-zinc-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="mb-12 max-w-3xl">
            <Reveal>
              <span className="text-primary text-xs font-bold tracking-widest uppercase">
                <CmsText>Our Operating Ethos</CmsText>
              </span>
              <h2 className="mt-2 text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl">
                <CmsText>Four principles guiding every unit we design.</CmsText>
              </h2>
              <p className="mt-3 text-base leading-relaxed font-medium text-zinc-600">
                <CmsText>
                  Right-sizing, transparent engineering claims, and field-proven
                  reliability over marketing hype.
                </CmsText>
              </p>
            </Reveal>
          </div>

          {/* 2x2 Asymmetric Grid with Left-Border Accents */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {legacyPrinciples.map((p, idx) => (
              <div
                key={p.title}
                className="rounded-r-2xl border-t border-r border-b border-l-4 border-zinc-200 border-zinc-900 bg-zinc-50 p-8 transition-all duration-300 hover:bg-zinc-100/60"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-sm">
                    <p.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <span className="font-mono text-xs font-bold text-zinc-400">
                    <CmsText>P-0</CmsText>
                    <CmsText>{idx + 1}</CmsText>
                  </span>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-zinc-900">
                  <CmsText>{p.title}</CmsText>
                </h3>
                <p className="mt-3 text-xs leading-relaxed font-medium text-zinc-600 md:text-sm">
                  <CmsText>{p.description}</CmsText>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Dual Manufacturing Facilities Showcase */}
      <section className="border-b border-zinc-200 bg-zinc-50/70 py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="mb-12 max-w-3xl">
            <Reveal>
              <span className="text-primary text-xs font-bold tracking-widest uppercase">
                <CmsText>Factory Infrastructure</CmsText>
              </span>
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
                  src="/product/IMG_1156.JPG"
                  alt="Industrial Dehumidification Assembly Bay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                  <CmsText>Heavy Structural Fabrication & Sheet Metal</CmsText>
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-500 uppercase">
                  <MapPin className="text-primary h-3.5 w-3.5" />
                  <CmsText> NCR Plant 1</CmsText>
                </span>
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
                  src="/product/IMG_1296.JPG"
                  alt="Desiccant Rotor & Refrigeration Testing Bay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                  <CmsText>Rotor Integration & Psychrometric Testing</CmsText>
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-500 uppercase">
                  <MapPin className="text-primary h-3.5 w-3.5" />
                  <CmsText> NCR Plant 2</CmsText>
                </span>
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
    </div>
  );
}
