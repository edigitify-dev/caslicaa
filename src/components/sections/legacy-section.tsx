"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck, Hourglass, ShieldCheck } from "lucide-react";

import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const principles = [
  {
    icon: Hourglass,
    title: "Long-term by design",
    description:
      "We size for the decade a system has to run, not the day it ships. Right-sizing and serviceability come before margin in every design review.",
  },
  {
    icon: ShieldCheck,
    title: "Trust as infrastructure",
    description:
      "Repeat AMC contracts and clients who come back aren't a tagline for us — they're the actual scoreboard we track.",
  },
  {
    icon: BadgeCheck,
    title: "Innovation with proof attached",
    description:
      "Every new technology we ship carries a badge — Launching or Proven in Field — because innovation without follow-through is just noise.",
  },
  {
    icon: Award,
    title: "Young company, no shortcuts",
    description:
      "Some of the names we compete with have been at this for sixty years. Casilica itself is twelve — we're not going to claim otherwise. But the engineering instincts here didn't start from zero: the promoter group behind Casilica has been building air-treatment equipment for over four decades. We just intend to earn the rest of that trust faster, the only way it's ever actually earned: one honest project at a time.",
  },
];

const stats = [
  { value: 12, suffix: "+", label: "Years of Casilica" },
  { value: 40, suffix: "+", label: "Years of group engineering heritage" },
];

export function LegacySection() {
  return (
    <section
      id="legacy"
      className="relative overflow-hidden border-t border-white/5 bg-primary-dark py-20 md:py-28 lg:py-32"
    >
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

      {/* Ghost Numeral */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 top-6 select-none text-[26vw] font-black leading-none tracking-tighter text-white/[0.035] lg:top-0 lg:text-[18vw]"
      >
        40+
      </div>

      {/* Background Glow */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-40 top-1/3 h-[550px] w-[550px] rounded-full bg-primary/20 blur-[140px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -right-40 bottom-0 h-[550px] w-[550px] rounded-full bg-primary-light/20 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                We&apos;re building a{" "}
                <span className="inline-block pr-1 text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary">
                  legacy
                </span>
                , not a quarter.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                Short-term wins are easy to chase and easy to lose. We&apos;d
                rather be the system still running, still trusted, twenty
                years from now — and we design every decision, from rotor
                material to after-sales service, around that.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3} className="shrink-0">
            <div className="flex divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
              {stats.map((stat) => (
                <div key={stat.label} className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={stat.value} />
                    <span className="text-primary-light">{stat.suffix}</span>
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-12 sm:grid-cols-2 md:mt-20">
          {principles.map((principle) => (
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
  );
}
