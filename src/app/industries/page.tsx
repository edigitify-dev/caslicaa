import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";

import type { Metadata } from "next";

import { ArrowRight, Factory, Layers } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { IndustriesCatalog } from "@/components/industries/industries-catalog";
import { ApplicationsTable } from "@/components/industries/applications-table";
import { applications } from "@/config/applications";
import { industries, industryCategories } from "@/config/industries";
import { siteConfig } from "@/config/site";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: `Industries & Applications | ${siteConfig.name}`,
  description:
    "The sectors Casilica designs for, and the specific moisture problem, condensation, corrosion, drying or mould, that shows up in each one.",
};

export default function IndustriesPage() {
  const sectorCount = industryCategories.length - 1;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#0b3329] pt-28 pb-24 md:pt-40 md:pb-32 lg:min-h-[760px]">
        {/* Photo: right side on desktop, faint backdrop on mobile */}
        <div aria-hidden className="absolute inset-0 -z-20">
          <div className="absolute inset-y-0 right-0 w-full md:w-[68%]">
            <Image
              src="/images/about-equipment.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 68vw, 100vw"
              className="object-cover opacity-30 md:opacity-100"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b3329]/70 via-transparent to-transparent" />
        </div>

        {/* Curved green sweep that masks the photo's left edge */}
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full md:block"
        >
          <defs>
            <linearGradient id="heroSweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#0b3329" />
              <stop offset="0.7" stopColor="#0b3329" />
              <stop offset="1" stopColor="#1f7a5c" />
            </linearGradient>
            <linearGradient id="heroBand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#34d399" stopOpacity="0.28" />
              <stop offset="1" stopColor="#34d399" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 0 H46 C47 34 53 58 66 76 C71 83 76 91 82 100 H0 Z"
            fill="url(#heroSweep)"
          />
          <path
            d="M46 0 C47 34 53 58 66 76 C71 83 76 91 82 100 L90 100 C80 84 72 74 62 60 C54 48 50 24 49 0 Z"
            fill="url(#heroBand)"
          />
          <path
            d="M49 0 C50 34 56 58 69 76 C74 83 79 91 85 100"
            fill="none"
            stroke="#a7f3d0"
            strokeOpacity="0.55"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M46 0 C47 34 53 58 66 76 C71 83 76 91 82 100"
            fill="none"
            stroke="#a7f3d0"
            strokeOpacity="0.25"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-[#0b3329]/60 px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-white/90 uppercase backdrop-blur">
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-full bg-emerald-400"
                />
                <CmsText>
                  Industrial Drying &amp; Dehumidification Solutions
                </CmsText>
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-8 text-5xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                <CmsText>Built for the room</CmsText>
                <br />
                <CmsText>you </CmsText>
                <span className="bg-gradient-to-r from-emerald-300 to-emerald-200 bg-clip-text text-transparent">
                  <CmsText>actually have.</CmsText>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75">
                <CmsText>
                  Every sector below shows the specific processes we design for
                  and the root-cause application, condensation, corrosion,
                  drying, that actually drives the spec. Don&apos;t see your
                  exact case listed? Get in touch and we&apos;ll tell you
                  honestly whether we&apos;re a fit.
                </CmsText>
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-6 rounded-full bg-gradient-to-r from-emerald-200 to-emerald-300 py-4 pr-5 pl-8 text-sm font-semibold text-emerald-950 shadow-lg shadow-black/25 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <CmsText>Talk to an Expert</CmsText>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="#applications"
                  className="group inline-flex items-center gap-4 border-b border-white/40 pb-2 text-sm text-white/70 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <CmsText>Explore Solutions</CmsText>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Stats */}
          <Reveal delay={0.35}>
            <div className="mt-12 flex w-full divide-x divide-white/15 overflow-hidden rounded-3xl border border-white/20 bg-[#0b3329]/55 shadow-2xl shadow-black/30 backdrop-blur-xl sm:w-fit lg:absolute lg:right-24 lg:bottom-0 lg:mt-0 lg:translate-y-[5.5rem]">
              <div className="flex flex-1 items-center gap-4 px-6 py-6 md:gap-5 md:px-9 md:py-7">
                <Factory
                  aria-hidden
                  className="h-8 w-8 shrink-0 text-emerald-300"
                  strokeWidth={1.5}
                />
                <div>
                  <div className="flex items-baseline text-3xl font-semibold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={industries.length} />
                    <span className="text-emerald-300">
                      <CmsText>+</CmsText>
                    </span>
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium tracking-[0.14em] text-white/70 uppercase">
                    <CmsText>Industries Served</CmsText>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 items-center gap-4 px-6 py-6 md:gap-5 md:px-9 md:py-7">
                <Layers
                  aria-hidden
                  className="h-8 w-8 shrink-0 text-emerald-300"
                  strokeWidth={1.5}
                />
                <div>
                  <div className="text-3xl font-semibold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={sectorCount} />
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium tracking-[0.14em] text-white/70 uppercase">
                    <CmsText>Sectors Covered</CmsText>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Applications */}
      <section
        id="applications"
        className="relative scroll-mt-20 bg-[#f8faf9] pt-16 md:pt-20 lg:pt-36"
      >
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Reveal>
            <div className="mb-10 grid gap-6 md:mb-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">
                  <span
                    aria-hidden
                    className="bg-primary h-3.5 w-0.5 rounded-full"
                  />
                  <CmsText>Our Focus</CmsText>
                </div>
                <h2 className="mt-4 text-3xl leading-[1.12] font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
                  <CmsText>The </CmsText>
                  {applications.length}
                  <CmsText> root-cause problems</CmsText>
                  <br />
                  <span className="text-primary">
                    <CmsText>we design for.</CmsText>
                  </span>
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-500 sm:text-base lg:col-span-6 lg:justify-self-end">
                <CmsText>
                  From condensation and corrosion to precise drying and moisture
                  control, our systems are engineered for real industrial
                  environments — providing reliable, efficient and
                  application-specific solutions.
                </CmsText>
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ApplicationsTable />
          </Reveal>
        </div>
      </section>

      {/* Industries */}
      <section className="relative bg-zinc-50 py-16 md:py-20 lg:py-24">
        <div className="mx-auto mb-8 max-w-[1800px] px-5 sm:px-6 md:mb-10 md:px-12 lg:px-24">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl">
                <CmsText>Where each application shows up.</CmsText>
              </h2>
            </div>
          </Reveal>
        </div>
        <IndustriesCatalog />

        {/* <div className="mx-auto mt-16 max-w-[1800px] px-5 sm:px-6 md:mt-20 md:px-12 lg:px-24">
          <Reveal>
            <div className="flex flex-col items-center gap-6 rounded-[2rem] border border-black/5 bg-white px-6 py-10 text-center shadow-sm md:px-12 md:py-12">
              <div>
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 md:text-xl">
                  <CmsText>Don&apos;t see your exact application?</CmsText>
                </h3>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-500 md:text-base">
                  <CmsText>
                    Get in touch and we&apos;ll tell you honestly whether
                    we&apos;re a fit for your facility.
                  </CmsText>
                </p>
              </div>
              <Link
                href="/contact"
                className="group bg-primary shadow-primary/20 hover:bg-primary-hover hover:shadow-primary/40 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:scale-105"
              >
                <CmsText>Get in Touch</CmsText>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </Reveal>
        </div> */}

        {/* CTA */}
        <CtaSection />
      </section>
    </>
  );
}
