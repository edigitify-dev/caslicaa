import { StaticPageSeo } from "@/components/seo/static-page-seo";
import { createPageMetadata } from "@/lib/seo";
import { seoPages } from "@/config/seo-pages";
import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  BatteryCharging,
  Flame,
  Gauge,
  Leaf,
  Pill,
  ShieldCheck,
  ThermometerSnowflake,
  Wheat,
  Zap,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { InnovationCatalog } from "@/components/innovation/innovation-catalog";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = createPageMetadata(
  seoPages.find((page) => page.path === "/innovation")!,
);

/* ---------- Pillar building blocks ---------- */

const card =
  "relative flex h-full flex-col rounded-[28px] border border-white bg-white/80 p-6 shadow-[0_1px_0_rgb(255_255_255),0_20px_50px_-20px_rgb(24_60_45/0.18)] ring-1 ring-zinc-200/70 backdrop-blur-sm sm:p-8";

function PillarNumber({ n }: { n: string }) {
  return (
    <div className="flex items-center gap-3 text-sm font-semibold text-emerald-900/70">
      {n}
      <span className="h-px w-10 bg-emerald-900/20" />
    </div>
  );
}

function IconTile({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800 ring-1 ring-emerald-900/10">
      {children}
    </div>
  );
}

function PillarFooter({ left, right }: { left: string; right: string }) {
  return (
    <div className="mt-auto flex items-center justify-between pt-6 text-xs text-zinc-500">
      <span>
        <CmsText>{left}</CmsText>
      </span>
      <span>
        <CmsText>{right}</CmsText>
      </span>
    </div>
  );
}

function FloatingStat({
  value,
  label,
  icon,
  className = "",
}: {
  value: string;
  label: string;
  icon: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex items-start gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg ring-1 shadow-emerald-950/10 ring-zinc-200/80 ${className}`}
    >
      <div>
        <div className="text-xl leading-none font-bold text-emerald-700">
          <CmsText>{value}</CmsText>
        </div>
        <div className="mt-1.5 max-w-[7.5rem] text-[11px] leading-snug text-emerald-900/70">
          <CmsText>{label}</CmsText>
        </div>
      </div>
      <span className="mt-auto flex h-6 w-6 items-center justify-center rounded-full ring-1 ring-emerald-900/20">
        {icon}
      </span>
    </div>
  );
}

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 shadow-sm">
      <span className="text-emerald-700">{icon}</span>
      {children}
    </span>
  );
}

export default function InnovationPage() {
  return (
    <>
      <StaticPageSeo path="/innovation" />
      {/* Hero banner */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-7xl px-5 pt-24 pb-6 md:pt-36">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 md:text-5xl">
            <CmsText>R&D & Engineering Innovation</CmsText>
          </h1>
        </div>
        <Reveal delay={0.1}>
          <div className="relative w-full overflow-hidden">
            <Image
              src="/banner/r&d.png"
              alt="Casilica Innovation & R&D Banner"
              width={1774}
              height={887}
              priority
              className="block h-auto w-full"
              sizes="100vw"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-zinc-200" />
          </div>
        </Reveal>
      </section>

      {/* ================= Four Pillars ================= */}
      <section className="relative overflow-hidden bg-[#f4f8f5] py-16 text-zinc-900 md:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 [background:radial-gradient(60rem_30rem_at_10%_0%,rgb(209_237_221/0.7),transparent),radial-gradient(50rem_30rem_at_100%_100%,rgb(225_240_232/0.8),transparent)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <Reveal>
            <div className="mb-12 grid gap-8 lg:mb-14 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                {/* <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-emerald-900/60 uppercase">
                  <span className="h-px w-8 bg-emerald-900/30" />
                  <CmsText>Engineering Excellence</CmsText>
                </div> */}
                <h2 className="mt-5 text-4xl leading-[1.05] font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                  <CmsText>Four Pillars of Casilica</CmsText>
                  <br />
                  <span className="bg-gradient-to-r from-emerald-700 to-emerald-500 bg-clip-text text-transparent">
                    <CmsText>Desiccant</CmsText>
                  </span>{" "}
                  <CmsText>Efficiency</CmsText>
                </h2>
              </div>
              <p className="max-w-md border-l border-emerald-900/20 pl-6 text-base leading-relaxed text-zinc-600 lg:col-span-5 lg:justify-self-end">
                <CmsText>
                  How our engineering team approaches moisture control, heat
                  recovery, and electrical load optimization to deliver higher
                  efficiency, lower energy use, and long-term reliability.
                </CmsText>
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* ---- 01 Low-temp reactivation ---- */}
            <Reveal delay={0.05}>
              <article className={card}>
                <PillarNumber n="01" />
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <IconTile>
                      <ThermometerSnowflake className="h-6 w-6" />
                    </IconTile>
                    <h3 className="mt-6 text-2xl leading-tight font-semibold text-zinc-950">
                      <CmsText>Low-Temp Reactivation</CmsText>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      <CmsText>
                        Lowering desiccant matrix reactivation thresholds from
                        traditional 140°C down to 80°C using synthetic MOF
                        materials.
                      </CmsText>
                    </p>
                  </div>
                  <div className="relative min-h-[200px]">
                    <Image
                      src="/r80-rotor.png"
                      alt="R80 MOF desiccant rotor"
                      width={640}
                      height={640}
                      className="h-full w-full object-contain sm:absolute sm:inset-0 sm:left-6 sm:scale-125"
                      sizes="(min-width: 1024px) 25vw, 50vw"
                    />
                    {/* <FloatingStat
                      value="-60°C"
                      label="Lower activation temperature"
                      icon={
                        <ArrowDown className="h-3.5 w-3.5 text-emerald-700" />
                      }
                      className="bottom-2 left-0 sm:-left-6"
                    /> */}
                  </div>
                </div>

                <div className="mt-7">
                  <div className="text-xs font-semibold text-zinc-800">
                    <CmsText>Reactivation Temperature</CmsText>
                  </div>
                  <div className="mt-3 space-y-3" aria-hidden>
                    <div className="flex items-center gap-4 text-xs text-zinc-500">
                      <span className="w-28 shrink-0">
                        <CmsText>Traditional rotor</CmsText>
                      </span>
                      <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-zinc-100 to-zinc-300" />
                      <span className="w-10 text-right tabular-nums">
                        140°C
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-semibold text-emerald-800">
                      <span className="w-28 shrink-0 text-zinc-800">
                        <CmsText>R80 MOF rotor</CmsText>
                      </span>
                      <div className="h-2 flex-1 rounded-full bg-zinc-200/80">
                        <div className="h-2 w-[57%] rounded-full bg-gradient-to-r from-emerald-800 to-emerald-500" />
                      </div>
                      <span className="w-10 text-right tabular-nums">80°C</span>
                    </div>
                  </div>
                </div>
                {/* <PillarFooter left="MOF Matrix Tech" right="R80 Series" /> */}
              </article>
            </Reveal>

            {/* ---- 02 Thermodynamic recovery ---- */}
            <Reveal delay={0.1}>
              <article className={card}>
                <PillarNumber n="02" />
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <IconTile>
                      <Flame className="h-6 w-6" />
                    </IconTile>
                    <h3 className="mt-6 text-2xl leading-tight font-semibold text-zinc-950">
                      <CmsText>Thermodynamic Recovery</CmsText>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      <CmsText>
                        Capturing exhaust air thermal energy with plate
                        exchangers and heat pumps to eliminate wasteful fresh
                        energy draw.
                      </CmsText>
                    </p>
                  </div>
                  <div className="relative min-h-[200px]">
                    <Image
                      src="/heat-exchanger.png"
                      alt="Plate heat exchanger with heat recovery airflow"
                      width={640}
                      height={640}
                      className="h-full w-full object-contain sm:absolute sm:inset-0 sm:scale-110"
                      sizes="(min-width: 1024px) 25vw, 50vw"
                    />
                    {/* <FloatingStat
                      value="40%"
                      label="Thermal Energy Saved"
                      icon={
                        <ArrowUpRight className="h-3.5 w-3.5 text-emerald-700" />
                      }
                      className="top-0 right-0"
                    /> */}
                  </div>
                </div>

                <div className="mt-7">
                  <div className="text-xs font-semibold text-zinc-800">
                    <CmsText>Energy Utilization</CmsText>
                  </div>
                  <div className="mt-3 flex items-center gap-4" aria-hidden>
                    <div className="flex h-2 flex-1 overflow-hidden rounded-full bg-zinc-200/80">
                      <div className="h-full w-[60%] bg-zinc-400" />
                      <div className="h-full w-[40%] bg-emerald-600" />
                    </div>
                    <span className="text-xs font-semibold text-emerald-800">
                      <CmsText>40% Thermal Saved</CmsText>
                    </span>
                  </div>
                  {/* <div className="mt-2 text-xs text-zinc-500">
                    <CmsText>Fresh energy</CmsText>
                  </div> */}
                </div>
                {/* <PillarFooter left="Heat Recapture" right="VD 2.0 Loop" /> */}
              </article>
            </Reveal>

            {/* ---- 03 Thyristor modulation ---- */}
            <Reveal delay={0.15}>
              <article className={card}>
                <PillarNumber n="03" />
                <div className="mt-5 grid gap-6 sm:grid-cols-[0.85fr_1.15fr]">
                  <div>
                    <IconTile>
                      <Gauge className="h-6 w-6" />
                    </IconTile>
                    <h3 className="mt-6 text-2xl leading-tight font-semibold text-zinc-950">
                      <CmsText>Thyristor Modulation</CmsText>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      <CmsText>
                        Stepless digital PID heater modulation preventing
                        temperature overshoot and reducing heater duty cycle
                        energy consumption.
                      </CmsText>
                    </p>
                  </div>

                  {/* Control response chart */}
                  <div>
                    <div className="relative" aria-hidden>
                      <svg viewBox="0 0 320 150" className="w-full">
                        <defs>
                          <linearGradient
                            id="pidFill"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0"
                              stopColor="rgb(16 185 129)"
                              stopOpacity="0.22"
                            />
                            <stop
                              offset="1"
                              stopColor="rgb(16 185 129)"
                              stopOpacity="0"
                            />
                          </linearGradient>
                        </defs>
                        {[20, 55, 90, 125].map((y) => (
                          <line
                            key={y}
                            x1="44"
                            x2="316"
                            y1={y}
                            y2={y}
                            stroke="#e4e4e7"
                            strokeWidth="1"
                          />
                        ))}
                        {[
                          ["180°C", 24],
                          ["120°C", 59],
                          ["60°C", 94],
                          ["0°C", 129],
                        ].map(([t, y]) => (
                          <text
                            key={t}
                            x="0"
                            y={y as number}
                            fontSize="10"
                            fill="#71717a"
                          >
                            {t}
                          </text>
                        ))}
                        <path
                          d="M44 118 C100 118 130 100 170 70 C210 42 250 38 316 36 L316 125 L44 125 Z"
                          fill="url(#pidFill)"
                        />
                        <path
                          d="M44 120 C90 120 110 80 140 52 C165 34 185 34 220 44 C250 50 280 46 316 44"
                          fill="none"
                          stroke="#a1a1aa"
                          strokeWidth="2"
                          strokeDasharray="5 5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M44 118 C100 118 130 100 170 70 C210 42 250 38 316 36"
                          fill="none"
                          stroke="#047857"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <line
                          x1="226"
                          x2="226"
                          y1="22"
                          y2="125"
                          stroke="#a7f3d0"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx="226"
                          cy="42"
                          r="5"
                          fill="#fff"
                          stroke="#047857"
                          strokeWidth="3"
                        />
                      </svg>
                      {/* <span className="absolute top-0 left-[58%] -translate-x-1/2 -translate-y-1 rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-medium text-emerald-800 shadow-sm">
                        <CmsText>No Overshoot</CmsText>
                      </span> */}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-3 text-[11px] text-zinc-500">
                      <span className="flex items-center gap-2">
                        <span className="h-0 w-5 border-t-2 border-dashed border-zinc-400" />
                        <CmsText>Traditional Control</CmsText>
                      </span>
                      <span className="flex items-center gap-2 font-medium text-emerald-800">
                        <span className="h-0.5 w-5 rounded bg-emerald-700" />
                        <CmsText>Stepless PID Control</CmsText>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 sm:justify-end">
                  <Chip icon={<Zap className="h-4 w-4" />}>
                    <CmsText>Stable Temperature</CmsText>
                  </Chip>
                  <Chip icon={<Leaf className="h-4 w-4" />}>
                    <CmsText>Lower Energy Use</CmsText>
                  </Chip>
                  <Chip icon={<Activity className="h-4 w-4" />}>
                    <CmsText>Smooth Operation</CmsText>
                  </Chip>
                </div>
                {/* <PillarFooter left="Stepless PID Control" right="Solid-State" /> */}
              </article>
            </Reveal>

            {/* ---- 04 Application match ---- */}
            <Reveal delay={0.2}>
              <article className={card}>
                <PillarNumber n="04" />
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <IconTile>
                      <ShieldCheck className="h-6 w-6" />
                    </IconTile>
                    <h3 className="mt-6 text-2xl leading-tight font-semibold text-zinc-950">
                      <CmsText>Application Match</CmsText>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      <CmsText>
                        Custom airflow path designs matching pharmaceutical FBD,
                        lithium dry rooms, and food drying processes without
                        thermal mismatch.
                      </CmsText>
                    </p>
                  </div>
                  <div className="relative min-h-[200px] overflow-hidden rounded-2xl">
                    <Image
                      src="/dry-room.png"
                      alt="Industrial dry room with desiccant dehumidification airflow"
                      width={800}
                      height={640}
                      className="h-full w-full object-cover"
                      sizes="(min-width: 1024px) 25vw, 50vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Chip icon={<Pill className="h-4 w-4" />}>
                    <CmsText>Pharma FBD</CmsText>
                  </Chip>
                  <Chip icon={<BatteryCharging className="h-4 w-4" />}>
                    <CmsText>Lithium dry rooms</CmsText>
                  </Chip>
                  <Chip icon={<Wheat className="h-4 w-4" />}>
                    <CmsText>Food drying</CmsText>
                  </Chip>
                </div>
                {/* <PillarFooter
                  left="Zero Thermal Mismatch"
                  right="Process-Fit"
                /> */}
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Innovation catalog */}
      <section className="relative bg-white py-14 md:py-20">
        <InnovationCatalog />

        {/* Consultation callout */}
        {/* <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal delay={0.2}>
            <div className="relative mt-16 overflow-hidden rounded-3xl bg-zinc-900 px-6 py-12 text-center sm:px-12 sm:py-16 md:mt-20">
              <div
                aria-hidden
                className="bg-primary/30 pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full blur-3xl"
              />
              <div className="relative">
                <h3 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight text-balance text-white sm:text-3xl">
                  <CmsText>
                    Partner with Casilica R&D for Next-Gen Process
                    Dehumidification
                  </CmsText>
                </h3>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  <CmsText>
                    Interested in testing low-temperature R80 MOF rotors or
                    custom heat pump integration in your industrial facility?
                    Talk with our R&D engineers.
                  </CmsText>
                </p>
                <div className="mt-8 flex justify-center">
                  <Link
                    href="/contact"
                    className="group bg-primary hover:bg-primary-hover inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <CmsText>Contact R&D Engineering Team</CmsText>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div> */}

        {/* CTA */}
        <CtaSection />
      </section>
    </>
  );
}
