"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { legacyPrinciples as principles, legacyStats as stats } from "@/config/legacy";

export function LegacySection() {
  return (
    <section
      id="legacy"
      className="relative overflow-hidden border-t border-crystal-200 py-20 md:py-28 lg:py-32 text-zinc-900"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, var(--crystal-50) 100%)", borderColor: "var(--crystal-200)" }}
    >
      {/* Ghost Numeral */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 top-6 select-none text-[26vw] font-black leading-none tracking-tighter text-zinc-100 lg:top-0 lg:text-[18vw]"
      >
        40+
      </div>

      <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.15]">
                We&apos;re building a{" "}
                <span className="text-primary underline decoration-primary/30 underline-offset-8">
                  legacy
                </span>
                , not a quarter.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-600">
                Short-term wins are easy to chase and easy to lose. We&apos;d
                rather be the system still running, still trusted, twenty
                years from now, and we design every decision, from rotor
                material to after-sales service, around that.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3} className="shrink-0">
            <div className="flex divide-x rounded-3xl border shadow-sm" style={{ borderColor: "var(--crystal-200)", background: "linear-gradient(145deg, #ffffff, var(--crystal-50))" }}>
              {stats.map((stat) => (
                <div key={stat.label} className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                    <AnimatedCounter value={stat.value} />
                    <span className="text-primary">{stat.suffix}</span>
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-semibold uppercase leading-snug tracking-wider text-zinc-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {principles.map((principle) => (
            <StaggerItem key={principle.title}>
              <div className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl" style={{ borderColor: "var(--crystal-200)", background: "linear-gradient(145deg, #ffffff 60%, var(--crystal-50) 100%)" }}>
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-zinc-200 text-zinc-900 shadow-sm transition-transform duration-300 group-hover:scale-110">
                  <principle.icon className="h-4 w-4" strokeWidth={1.75} />
                </div>

                <h3 className="relative z-10 text-base font-bold tracking-tight text-zinc-900">
                  {principle.title}
                </h3>
                <p className="relative z-10 line-clamp-3 text-sm leading-relaxed text-zinc-600 font-medium">
                  {principle.description}
                </p>

                <Link
                  href="/about"
                  className="relative z-10 mt-2 inline-flex w-fit items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:text-primary-dark"
                >
                  Read more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <div className="relative z-10 mt-auto h-[2px] w-10 rounded-full bg-zinc-200 transition-all duration-300 group-hover:w-full group-hover:bg-primary" />
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
