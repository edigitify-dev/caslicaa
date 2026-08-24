import type { Metadata } from "next";

import { Reveal } from "@/components/motion/reveal";
import { PsychrometricCalculator } from "@/components/tools/psychrometric-calculator";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Psychrometric Calculator | ${siteConfig.name}`,
  description:
    "Convert dry-bulb temperature and relative humidity into dew point and moisture content: a quick estimate for scoping a dehumidification requirement.",
};

export default function ToolsPage() {
  return (
    <section className="relative overflow-hidden bg-zinc-50 pb-16 pt-32 md:pb-24 md:pt-40">
      {/* Grid Texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #171717 1px, transparent 1px), linear-gradient(to bottom, #171717 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 80%)",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 80%)",
        }}
      />

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-primary-light/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-12">
        <div className="max-w-2xl">
          <Reveal>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.15]">
              Psychrometric{" "}
              <span className="inline-block pr-1 text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
                Calculator
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-600">
              Move the sliders to convert dry-bulb temperature and relative
              humidity into dew point and moisture content, useful for a
              quick estimate while scoping a dehumidification requirement.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-12 md:mt-16">
          <PsychrometricCalculator />
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-zinc-400">
            Estimated using the Magnus-Tetens approximation at standard sea-level
            pressure, accurate to roughly ±0.4°C, intended for scoping
            purposes rather than certified design calculations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
