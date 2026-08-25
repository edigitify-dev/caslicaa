import type { Metadata } from "next";
import { Factory, Rocket } from "lucide-react";

import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { FacilitySection } from "@/components/sections/facility-section";
import { WhyUsSection } from "@/components/sections/why-us-section";
import { legacyPrinciples } from "@/config/legacy";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About | ${siteConfig.name}`,
  description:
    "Casilica is twelve years old, backed by a promoter group with over four decades of air-treatment engineering heritage. Here's how that shapes what we build.",
};

const timeline = [
  {
    icon: Factory,
    value: "40+ years",
    label:
      "The promoter group behind Casilica builds air-treatment equipment, the engineering instincts here didn't start from zero.",
  },
  {
    icon: Rocket,
    value: "12+ years",
    label:
      "Casilica applies that heritage specifically to dehumidification, engineered systems for stringent moisture control.",
  },
];

export default function AboutPage() {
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
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/[0.03] px-5 py-2.5 text-xs font-bold text-primary-light shadow-sm tracking-widest uppercase backdrop-blur-md">
                  About Casilica
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                  Twelve years young, engineered like we&apos;ve done this for{" "}
                  <span className="inline-block pr-1 text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary">
                    forty.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                  {siteConfig.about}
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <p className="mt-3 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                  We&apos;re not going to claim sixty years of history we
                  don&apos;t have. But we&apos;re not starting from zero
                  either, and everything below is about what that actually
                  means in practice.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.3} className="shrink-0">
              <div className="flex divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={12} />
                    <span className="text-primary-light">+</span>
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Years of Casilica
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={40} />
                    <span className="text-primary-light">+</span>
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Years of group heritage
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={2} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Pre-engineered factories
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="relative bg-white py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
            <div className="lg:w-[55%]">
              <Reveal>
                <div className="mb-4 text-xs font-black text-primary uppercase tracking-[0.2em]">
                  Our Story
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900 leading-[1.2] mb-6">
                  A young company with old instincts.
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-base lg:text-lg text-zinc-600 leading-relaxed mb-5">
                  {siteConfig.facility} Every unit that leaves it is sized for
                  the decade it has to run, not the day it ships, right-sizing
                  and serviceability come before margin in every design
                  review we run.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="text-base lg:text-lg text-zinc-600 leading-relaxed">
                  That discipline isn&apos;t something we&apos;re inventing on
                  the fly. Repeat AMC contracts and clients who come back
                  aren&apos;t a tagline, they&apos;re the actual scoreboard we
                  track, and every new technology we ship carries a badge,
                  Launching or Proven in Field, because innovation without
                  follow-through is just noise.
                </p>
              </Reveal>
            </div>

            <div className="lg:w-[45%]">
              <Reveal delay={0.2}>
                <div className="relative flex flex-col gap-10 border-l-2 border-primary/15 pl-8">
                  {timeline.map((item) => (
                    <div key={item.value} className="relative">
                      <span className="absolute -left-8 top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-white" />
                      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <item.icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <div className="text-xl font-bold tracking-tight text-zinc-900">
                        {item.value}
                      </div>
                      <p className="mt-1 max-w-sm text-sm leading-relaxed text-zinc-500">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="relative overflow-hidden bg-primary-dark py-16 md:py-20 lg:py-24 border-t border-white/5">
        {/* Background Glow */}
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[500px] w-[500px] rounded-full bg-primary-light/10 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <Reveal className="max-w-2xl">
            <div className="mb-4 text-xs font-black text-primary-light uppercase tracking-[0.2em]">
              What We Stand For
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.2]">
              Four principles, no exceptions.
            </h2>
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-2">
            {legacyPrinciples.map((principle) => (
              <StaggerItem key={principle.title}>
                <div className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary-light/30 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-primary/10 lg:p-8">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-light/20 to-primary/10 text-primary-light ring-1 ring-inset ring-primary-light/20 transition-transform duration-500 group-hover:scale-110">
                    <principle.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>

                  <h3 className="relative z-10 text-lg font-bold tracking-tight text-white">
                    {principle.title}
                  </h3>
                  <p className="relative z-10 text-sm leading-relaxed text-zinc-400 lg:text-base">
                    {principle.description}
                  </p>

                  <div className="relative z-10 mt-auto h-[2px] w-10 rounded-full bg-white/10 transition-all duration-500 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-primary-light group-hover:to-primary" />
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <WhyUsSection />
      <FacilitySection />
    </>
  );
}
