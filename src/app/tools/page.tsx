
import { CmsText } from "@/components/cms/content";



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
    <section className="relative overflow-hidden bg-zinc-50 pt-24 pb-14 md:pt-40 md:pb-24">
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
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 80%)",
        }}
      />

      {/* Background Glow */}
      <div className="bg-primary/10 pointer-events-none absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full blur-[140px]" />
      <div className="bg-primary-light/10 pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
              <CmsText>Psychrometric</CmsText>
              <CmsText> </CmsText>
              <span className="from-primary to-primary-light inline-block bg-gradient-to-r bg-clip-text pr-1 text-transparent">
                <CmsText>Calculator</CmsText>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-relaxed font-medium text-zinc-600 lg:text-lg">
              <CmsText>
                Convert temperature and humidity into dew point and moisture
                content to quickly estimate dehumidification needs.
              </CmsText>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-12 md:mt-16">
          <PsychrometricCalculator />
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-zinc-400">
            <CmsText>
              Estimated using the Magnus-Tetens approximation at standard
              sea-level pressure, accurate to roughly ±0.4°C, intended for
              scoping purposes rather than certified design calculations.
            </CmsText>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
