import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { InnovationCatalog } from "@/components/innovation/innovation-catalog";
import { innovations } from "@/config/innovations";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Innovation | ${siteConfig.name}`,
  description:
    "What Casilica has shipped and what's launching next — rotor technology, heat recovery and controls, each one marked proven in field or launching.",
};

export default function InnovationPage() {
  const provenCount = innovations.filter((item) => item.status === "Proven in Field").length;
  const launchingCount = innovations.filter((item) => item.status === "Launching").length;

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
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                  Innovation,{" "}
                  <span className="inline-block pr-1 text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary">
                    every day.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                  Not a slogan. A running list of what we&apos;ve shipped.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-3 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                  Some of this is newly launching, some of it has already saved
                  our clients real energy on live projects. We&apos;re specific
                  about which is which.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.3} className="shrink-0">
              <div className="flex divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={provenCount} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Proven in Field
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={launchingCount} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Now Launching
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="relative bg-zinc-50 py-16 md:py-20 lg:py-24">
        <InnovationCatalog />
      </section>
    </>
  );
}
