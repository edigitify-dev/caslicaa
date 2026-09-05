import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Cpu, Lightbulb, ArrowUpRight, Flame, ShieldCheck, Gauge, ThermometerSnowflake } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { InnovationCatalog } from "@/components/innovation/innovation-catalog";
import { innovations } from "@/config/innovations";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `R&D & Engineering Innovation | ${siteConfig.name}`,
  description:
    "Explore Casilica's desiccant dehumidification breakthroughs: R80 MOF rotors, heat pump reactivation loops, VD2.0 heat recovery, and thyristor controls.",
};

export default function InnovationPage() {
  const provenCount = innovations.filter((item) => item.status === "Proven in Field").length;
  const launchingCount = innovations.filter((item) => item.status === "Launching").length;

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
              <span className="font-semibold text-primary">Innovation & R&D</span>
            </nav>
          </Reveal>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Reveal delay={0.05}>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                  <Lightbulb className="h-3.5 w-3.5" />
                  R&D Breakthroughs & Field-Tested Tech
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl lg:leading-tight">
                  Thermodynamic Innovation. Quantifiable Field Savings.
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-4 text-base font-medium text-zinc-600 md:text-lg leading-relaxed">
                  We don&apos;t build generic dehumidifiers. Casilica continuously advances low-temperature desiccant rotors, exhaust heat recovery exchangers, and solid-state digital controls to reduce total thermal energy consumption by up to 40%.
                </p>
              </Reveal>
            </div>

            {/* Stats Counter Banner */}
            <Reveal delay={0.2} className="shrink-0">
              <div className="flex divide-x divide-zinc-200 rounded-2xl border border-zinc-200 bg-zinc-50/70 shadow-xs">
                <div className="px-6 py-4 md:px-8 md:py-5 text-center sm:text-left">
                  <div className="text-2xl font-black text-zinc-900 lg:text-3xl">
                    {provenCount}
                  </div>
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                    Proven In Field
                  </div>
                </div>
                <div className="px-6 py-4 md:px-8 md:py-5 text-center sm:text-left">
                  <div className="text-2xl font-black text-zinc-900 lg:text-3xl">
                    {launchingCount}
                  </div>
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                    Now Launching
                  </div>
                </div>
                <div className="px-6 py-4 md:px-8 md:py-5 text-center sm:text-left">
                  <div className="text-2xl font-black text-zinc-900 lg:text-3xl">
                    {innovations.length}
                  </div>
                  <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                    Active Projects
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Engineering Pillars Section - Pure White Background */}
      <section className="relative border-b border-zinc-200/80 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                <Cpu className="h-3.5 w-3.5" />
                R&D Architecture
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                Four Pillars of Casilica Desiccant Efficiency
              </h2>
              <p className="mt-2 text-sm text-zinc-600 sm:text-base">
                How our engineering team approaches moisture control, heat recovery, and electrical load optimization.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all hover:border-primary/40 hover:shadow-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ThermometerSnowflake className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-zinc-900">
                  Low-Temp Reactivation
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  Lowering desiccant matrix reactivation thresholds from traditional 140°C down to 80°C using synthetic MOF materials.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all hover:border-primary/40 hover:shadow-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Flame className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-zinc-900">
                  Thermodynamic Recovery
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  Capturing exhaust air thermal energy with plate exchangers and heat pumps to eliminate wasteful fresh energy draw.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="h-full rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all hover:border-primary/40 hover:shadow-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Gauge className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-zinc-900">
                  Thyristor Modulation
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  Stepless digital PID heater modulation preventing temperature overshoot and reducing heater duty cycle energy consumption.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="h-full rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all hover:border-primary/40 hover:shadow-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-zinc-900">
                  Application Match
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  Custom airflow path designs matching pharmaceutical FBD, lithium dry rooms, and food drying processes without thermal mismatch.
                </p>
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
