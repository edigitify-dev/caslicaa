import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Flame, ShieldCheck, Gauge, ThermometerSnowflake } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { InnovationCatalog } from "@/components/innovation/innovation-catalog";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `R&D & Engineering Innovation | ${siteConfig.name}`,
  description:
    "Explore Casilica's desiccant dehumidification breakthroughs: R80 MOF rotors, heat pump reactivation loops, VD2.0 heat recovery, and thyristor controls.",
};

export default function InnovationPage() {
  return (
    <>
      {/* Hero Header Section - Pure White Background */}
      <section className="relative border-b border-zinc-200/80 bg-white pb-0 pt-14 md:pt-16">
        <div className="w-full">
          {/* Full Width Edge-to-Edge Banner Image */}
          <Reveal delay={0.1}>
            <div className="relative w-full overflow-hidden bg-white">
              <Image
                src="/banner/r&d.png"
                alt="Casilica Innovation & R&D Banner"
                width={1774}
                height={887}
                priority
                className="w-full h-auto block"
                sizes="100vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Engineering Pillars Section - Pure White Premium Background */}
      <section className="relative border-b border-zinc-200/80 bg-white py-16 text-zinc-900 md:py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 max-w-none">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                Engineering Framework
              </span>
              <h2 className="mt-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight whitespace-nowrap">
                Four Pillars of Casilica Desiccant Efficiency
              </h2>
              <p className="mt-3 text-base text-zinc-600 sm:text-lg leading-relaxed max-w-3xl">
                How our engineering team approaches moisture control, heat recovery, and electrical load optimization.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Pillar 01 */}
            <Reveal delay={0.05}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:bg-white hover:shadow-xl hover:shadow-zinc-900/5">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-emerald-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-5 top-5 text-4xl font-black tracking-tighter text-zinc-200 select-none transition-colors group-hover:text-primary/20">
                  01
                </span>
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <ThermometerSnowflake className="h-6 w-6" />
                  </div>
                  <span className="mt-5 inline-flex items-center rounded-md border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                    80°C Threshold
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-zinc-900 transition-colors group-hover:text-primary">
                    Low-Temp Reactivation
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    Lowering desiccant matrix reactivation thresholds from traditional 140°C down to 80°C using synthetic MOF materials.
                  </p>
                </div>
                <div className="mt-6 border-t border-zinc-200/80 pt-4 text-[11px] font-medium text-zinc-500 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    MOF Matrix Tech
                  </span>
                  <span className="text-zinc-400 font-mono">R80 Series</span>
                </div>
              </div>
            </Reveal>

            {/* Pillar 02 */}
            <Reveal delay={0.1}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:bg-white hover:shadow-xl hover:shadow-zinc-900/5">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-emerald-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-5 top-5 text-4xl font-black tracking-tighter text-zinc-200 select-none transition-colors group-hover:text-primary/20">
                  02
                </span>
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <Flame className="h-6 w-6" />
                  </div>
                  <span className="mt-5 inline-flex items-center rounded-md border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                    40% Thermal Saved
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-zinc-900 transition-colors group-hover:text-primary">
                    Thermodynamic Recovery
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    Capturing exhaust air thermal energy with plate exchangers and heat pumps to eliminate wasteful fresh energy draw.
                  </p>
                </div>
                <div className="mt-6 border-t border-zinc-200/80 pt-4 text-[11px] font-medium text-zinc-500 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Heat Recapture
                  </span>
                  <span className="text-zinc-400 font-mono">VD 2.0 Loop</span>
                </div>
              </div>
            </Reveal>

            {/* Pillar 03 */}
            <Reveal delay={0.15}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:bg-white hover:shadow-xl hover:shadow-zinc-900/5">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-emerald-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-5 top-5 text-4xl font-black tracking-tighter text-zinc-200 select-none transition-colors group-hover:text-primary/20">
                  03
                </span>
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <Gauge className="h-6 w-6" />
                  </div>
                  <span className="mt-5 inline-flex items-center rounded-md border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                    Stepless PID Control
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-zinc-900 transition-colors group-hover:text-primary">
                    Thyristor Modulation
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    Stepless digital PID heater modulation preventing temperature overshoot and reducing heater duty cycle energy consumption.
                  </p>
                </div>
                <div className="mt-6 border-t border-zinc-200/80 pt-4 text-[11px] font-medium text-zinc-500 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    Zero Overshoot
                  </span>
                  <span className="text-zinc-400 font-mono">Solid-State</span>
                </div>
              </div>
            </Reveal>

            {/* Pillar 04 */}
            <Reveal delay={0.2}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:bg-white hover:shadow-xl hover:shadow-zinc-900/5">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-emerald-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-5 top-5 text-4xl font-black tracking-tighter text-zinc-200 select-none transition-colors group-hover:text-primary/20">
                  04
                </span>
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <span className="mt-5 inline-flex items-center rounded-md border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                    Zero Thermal Mismatch
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-zinc-900 transition-colors group-hover:text-primary">
                    Application Match
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    Custom airflow path designs matching pharmaceutical FBD, lithium dry rooms, and food drying processes without thermal mismatch.
                  </p>
                </div>
                <div className="mt-6 border-t border-zinc-200/80 pt-4 text-[11px] font-medium text-zinc-500 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Custom Airflows
                  </span>
                  <span className="text-zinc-400 font-mono">Process-Fit</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Innovation Catalog Section - Pure White Background */}
      <section className="relative bg-white py-14 md:py-20">
        <InnovationCatalog />

        {/* Bottom Consultation Callout */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal delay={0.2}>
            <div className="mt-16 rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center sm:p-12 md:mt-20">
              <h3 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl">
                Partner with Casilica R&D for Next-Gen Process Dehumidification
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-zinc-600 sm:text-base">
                Interested in testing low-temperature R80 MOF rotors or custom heat pump integration in your industrial facility? Talk with our R&D engineers.
              </p>
              <div className="mt-6 flex justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-primary-hover"
                >
                  Contact R&D Engineering Team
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
