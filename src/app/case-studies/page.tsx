import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sliders, ChevronRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { caseStudies } from "@/config/case-studies";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Industrial Case Studies | ${siteConfig.name}`,
  description:
    "Real engineering installations: moisture problems solved, desiccant solutions deployed, and quantifiable client outcomes achieved across 14 industrial sectors.",
};

export default function CaseStudiesPage() {
  const industryCount = new Set(caseStudies.map((study) => study.category)).size;

  return (
    <>
      {/* Hero Header Section - Pure White Background */}
      <section className="relative border-b border-zinc-200/80 bg-white pb-14 pt-28 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <Reveal>
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
              <Link href="/" className="transition-colors hover:text-zinc-900">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
              <span className="font-semibold text-primary">Case Studies</span>
            </nav>
          </Reveal>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Reveal delay={0.05}>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                  <Sliders className="h-3.5 w-3.5" />
                  Engineering Proof & Proven Outcomes
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl lg:leading-tight">
                  Real Dehumidification Installations. Quantifiable Results.
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-4 text-base font-medium text-zinc-600 md:text-lg leading-relaxed">
                  Explore 14 documented case studies detailing site moisture challenges, engineered desiccant solutions, and verified quality outcomes across pharmaceutical, energy, agricultural, and industrial processing facilities.
                </p>
              </Reveal>
            </div>

            {/* Stats Counter Banner */}
            <Reveal delay={0.2} className="shrink-0">
              <div className="flex divide-x divide-zinc-200 rounded-2xl border border-zinc-200 bg-zinc-50/70 shadow-xs">
                <div className="px-6 py-4 md:px-8 md:py-5 text-center sm:text-left">
                  <div className="text-2xl font-black text-zinc-900 lg:text-3xl">
                    {caseStudies.length}
                  </div>
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                    Documented Installations
                  </div>
                </div>
                <div className="px-6 py-4 md:px-8 md:py-5 text-center sm:text-left">
                  <div className="text-2xl font-black text-zinc-900 lg:text-3xl">
                    {industryCount}
                  </div>
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                    Sectors Covered
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Case Studies Grid - Pure White Background */}
      <section className="relative bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, index) => {
              const IconComp = study.icon;
              return (
                <Reveal key={study.slug} delay={Math.min(index, 6) * 0.05}>
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl sm:p-6"
                  >
                    <div>
                      {/* Card Image Showcase - CLEAN WITHOUT OVERLAY CAPSULES */}
                      <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-950">
                        <Image
                          src={study.image}
                          alt={study.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Client Name & Title */}
                      <span className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                        {study.client}
                      </span>
                      <h2 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-zinc-900 transition-colors group-hover:text-primary">
                        {study.title}
                      </h2>

                      {/* Summary */}
                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                        {study.summary}
                      </p>
                    </div>

                    {/* Bottom Metrics & Action */}
                    <div>
                      {study.metrics?.[0] && (
                        <div className="mt-5 rounded-xl border border-zinc-100 bg-zinc-50/80 p-3.5">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            {study.metrics[0].label}
                          </span>
                          <span className="mt-0.5 block text-xs font-bold text-emerald-950 sm:text-sm">
                            {study.metrics[0].value}
                          </span>
                        </div>
                      )}

                      <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs font-bold text-primary">
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                          Read Case Study
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          {/* Bottom Consultation CTA Box */}
          <Reveal delay={0.2}>
            <div className="mt-16 rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center sm:p-12 md:mt-20">
              <h3 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl">
                Require Custom Humidity Solutions for Your Process Facility?
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-zinc-600 sm:text-base">
                Get in touch with Casilica engineers for a site moisture audit, load calculation, and custom equipment sizing.
              </p>
              <div className="mt-6 flex justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-primary-hover"
                >
                  Request Application Consultation
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}


