import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { caseStudies } from "@/config/case-studies";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Case Studies | ${siteConfig.name}`,
  description:
    "Real installations, the problem we were called in to solve, how we solved it, and the outcome for the client.",
};

export default function CaseStudiesPage() {
  const industryCount = new Set(caseStudies.map((study) => study.industry)).size;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 bg-primary-dark pb-16 pt-32 md:pb-20 md:pt-40">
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
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-primary-light/20 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Reveal>
                <div className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-primary-light">
                  CASE STUDIES
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                  Real installations. Real numbers.
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                  The problem we were called in to solve, how we solved it, and what
                  changed for the client afterward. No stock photography, no
                  generic claims.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.3} className="shrink-0">
              <div className="flex divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={caseStudies.length} />
                    <span className="text-primary-light">+</span>
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Installations Documented
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={industryCount} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Industries Covered
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="relative bg-zinc-50 py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Reveal key={study.slug} delay={Math.min(index, 5) * 0.08}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/10 md:p-8"
                >
                  {/* Ghost icon */}
                  <study.icon
                    aria-hidden
                    strokeWidth={1}
                    className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 text-primary/[0.05] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-6"
                  />

                  <div className="relative z-10 mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light text-white shadow-md shadow-primary/20 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6">
                      <study.icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                      {study.industry}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-lg font-bold tracking-tight text-zinc-900 md:text-xl">
                      {study.client}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
                      {study.title}
                    </p>
                  </div>

                  {study.metrics?.[0] && (
                    <div className="relative z-10 mt-6 rounded-2xl border border-black/5 bg-zinc-50 p-4 transition-colors group-hover:bg-primary/5">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                        {study.metrics[0].label}
                      </span>
                      <span className="mt-1 block text-sm font-bold text-zinc-900">
                        {study.metrics[0].value}
                      </span>
                    </div>
                  )}

                  <div className="relative z-10 mt-6 flex items-center gap-2 text-sm font-bold text-primary">
                    Read case study
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Footer CTA */}
          <Reveal delay={0.3}>
            <div className="mt-16 flex flex-col items-center gap-6 rounded-[2rem] border border-black/5 bg-white px-6 py-10 text-center shadow-sm md:mt-20 md:px-12 md:py-12">
              <div>
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 md:text-xl">
                  Want results like these for your facility?
                </h3>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-500 md:text-base">
                  Tell us about your process and we&apos;ll tell you honestly whether
                  we&apos;re a fit.
                </p>
              </div>
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 hover:bg-primary-hover hover:shadow-primary/40"
              >
                Get in Touch
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
