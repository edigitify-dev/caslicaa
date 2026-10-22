
import { CmsText, CmsLink as Link } from "@/components/cms/content";



import type { Metadata } from "next";

import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { IndustriesCatalog } from "@/components/industries/industries-catalog";
import { ApplicationsTable } from "@/components/industries/applications-table";
import { applications } from "@/config/applications";
import { industries, industryCategories } from "@/config/industries";
import { siteConfig } from "@/config/site";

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
      <section className="bg-primary-dark relative overflow-hidden border-b border-white/5 pt-24 pb-14 pb-16 md:pt-40 md:pb-20">
        {/* Grid Texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 80%)",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 80%)",
          }}
        />

        {/* Background Glow */}
        <div className="bg-primary/20 pointer-events-none absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full blur-[140px]" />
        <div className="bg-primary-light/20 pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Reveal delay={0.1}>
                <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  <CmsText>Built for the room you actually have.</CmsText>
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 text-base leading-relaxed font-medium text-zinc-400 lg:text-lg">
                  <CmsText>
                    Every sector below shows the specific processes we design
                    for and the root-cause application, condensation, corrosion,
                    drying, that actually drives the spec. Don&apos;t see your
                    exact case listed? Get in touch and we&apos;ll tell you
                    honestly whether we&apos;re a fit.
                  </CmsText>
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.3} className="shrink-0">
              <div className="flex divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={industries.length} />
                    <span className="text-primary-light">
                      <CmsText>+</CmsText>
                    </span>
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] leading-snug font-medium tracking-wider text-zinc-500 uppercase">
                    <CmsText>Industries Served</CmsText>
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={sectorCount} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] leading-snug font-medium tracking-wider text-zinc-500 uppercase">
                    <CmsText>Sectors Covered</CmsText>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="relative bg-zinc-50 pt-16 md:pt-20 lg:pt-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Reveal>
            <div className="mb-8 max-w-2xl md:mb-10">
              <div className="text-primary mb-3 text-xs font-black tracking-[0.2em] uppercase">
                <CmsText>Applications</CmsText>
              </div>
              <h2 className="text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl">
                <CmsText>The </CmsText>
                <CmsText>{applications.length}</CmsText>
                <CmsText> root-cause problems we design for.</CmsText>
              </h2>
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
              <div className="text-primary mb-3 text-xs font-black tracking-[0.2em] uppercase">
                <CmsText>Industries</CmsText>
              </div>
              <h2 className="text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl">
                <CmsText>Where each application shows up.</CmsText>
              </h2>
            </div>
          </Reveal>
        </div>
        <IndustriesCatalog />

        <div className="mx-auto mt-16 max-w-[1800px] px-5 sm:px-6 md:mt-20 md:px-12 lg:px-24">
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
        </div>
      </section>
    </>
  );
}
