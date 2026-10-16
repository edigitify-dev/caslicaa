"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { applications } from "@/config/applications";
import { categoryIcons, industries } from "@/config/industries";

const EASE = [0.16, 1, 0.3, 1] as const;

const industryCardBackgrounds: Record<string, string> = {
  pharmaceutical: "/applications/cards/industry-pharmaceutical.png",
  "lithium-battery-dry-rooms": "/applications/cards/industry-lithium-battery.png",
  automotive: "/applications/cards/industry-automotive.png",
  "aviation-defence": "/applications/cards/industry-aviation-defence.png",
  "fertilizer-chemicals": "/applications/cards/industry-fertilizer-chemicals.png",
  "food-processing": "/applications/cards/industry-food-processing.png",
  "seed-storage": "/applications/cards/industry-seed-storage.png",
  "ice-cream": "/applications/cards/industry-ice-cream.png",
  chocolate: "/applications/cards/industry-chocolate.png",
  spices: "/applications/cards/industry-spices.png",
  "submarine-naval-marine": "/applications/cards/industry-marine.png",
  "tyre-creel-room": "/applications/cards/industry-tyre-creel.png",
  "indoor-swimming-pools": "/applications/cards/industry-swimming-pools.png",
  "leather-garments": "/applications/cards/industry-leather-garments.png",
  power: "/applications/cards/industry-power.png",
  "it-data-centres-telecom": "/applications/cards/industry-data-centres.png",
  "electronics-electrical": "/applications/cards/industry-data-centres.png",
};

const INDUSTRY_COPY: Record<string, string> = {
  pharmaceutical: "Maintains optimal humidity for stable, high-quality pharma production, protecting sensitive ingredients and keeping cleanrooms within strict regulatory limits.",
  "ice cream": "Prevents condensation and frost on production lines and cold stores, keeping products fresh and maintaining the smooth texture customers expect.",
  "indoor swimming pools": "Controls moisture in pool halls to prevent structural damage and keep indoor air comfortable and healthy for swimmers.",
  "cold storage": "Keeps warehouse air dry so frost, ice build-up and wet floors never slow operations, while protecting stored goods.",
  "food processing": "Holds humidity steady across production lines to protect shelf life, prevent mould growth and keep hygiene standards consistent.",
  "data centres": "Protects servers and switchgear from moisture that causes short circuits and corrosion, keeping data halls within safe humidity ranges.",
  museums: "Stabilises the air around artefacts and archives to slow decay, warping and mould, preserving valuable collections for future generations.",
  warehousing: "Keeps stored goods and packaging dry through humid seasons, preventing mould, rust and damaged stock.",
  "water treatment": "Stops damp air from corroding pumps, control panels and pipework in treatment plants, extending equipment life.",
  marine: "Defends hulls, cargo holds and onboard equipment against salt-laden humid air, reducing corrosion and moisture damage.",
  chemicals: "Keeps chemical plants and bagging areas dry, preventing caked fertilizer, corroded control equipment and spoiled product.",
  power: "Keeps switchgear rooms, turbine halls and control equipment dry to avoid insulation failure, corrosion and outages.",
  "it, data centres & telecom": "Protects dense, high-value electronics in server rooms and telecom sites from condensation and corrosion.",
  textiles: "Controls moisture content in fibre and fabric to keep weight, strength and colour consistent, preventing mildew.",
};

const CATEGORY_COPY: Array<[RegExp, (title: string) => string]> = [
  [/life|pharma|health|medic/i, (t) => `Keeps humidity tightly controlled in ${t.toLowerCase()} to protect sensitive products, maintain consistent quality and meet strict regulatory requirements.`],
  [/food|beverage|agri/i, (t) => `Removes excess moisture in ${t.toLowerCase()} to keep products fresh, safe and consistent, preventing condensation, mould and spoilage.`],
  [/commercial|hospitality|building|real/i, (t) => `Manages moisture in ${t.toLowerCase()} to protect the building, prevent condensation and mould, and keep indoor air comfortable for occupants.`],
  [/industr|manufact|energy|power|chem/i, (t) => `Cuts moisture-related downtime in ${t.toLowerCase()} by protecting equipment, materials and finished goods from corrosion and damp.`],
  [/storage|logistic|ware|transport/i, (t) => `Keeps stored goods in ${t.toLowerCase()} dry, so stock stays sellable and packaging stays intact throughout the year.`],
];

function fallbackCopy(title: string, category: string) {
  const match = CATEGORY_COPY.find(([re]) => re.test(category));
  return match
    ? match[1](title)
    : `Controls humidity in ${title.toLowerCase()} to protect products, equipment and people, preventing condensation, corrosion and mould.`;
}

function trimWords(text: string, max = 22) {
  const words = text.trim().split(/\s+/);
  return words.length <= max ? text.trim() : words.slice(0, max).join(" ").replace(/[,;:(\-]+$/, "") + "…";
}

type IndustryExtras = { description?: string; image?: string };

// ─────────────────────────────────────────────────────────────────────────────
// Industry card — fixed 240px height so the grid never reflows
// ─────────────────────────────────────────────────────────────────────────────
function IndustryCard({ industry }: { industry: (typeof industries)[0] }) {
  const CategoryIcon = categoryIcons[industry.category];
  const extras = industry as typeof industry & IndustryExtras;
  const bg = industryCardBackgrounds[industry.slug] || extras.image;
  const desc = trimWords(
    INDUSTRY_COPY[industry.title.toLowerCase()] ??
      extras.description ??
      fallbackCopy(industry.title, String(industry.category)),
  );

  return (
    <Link
      href={`/industries/${industry.slug}`}
      className={`group relative flex h-60 overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        bg ? "border-transparent" : "hover:border-primary/20"
      }`}
      style={bg ? undefined : {
        background: "linear-gradient(135deg,#ffffff 55%,var(--crystal-50) 100%)",
        borderColor: "var(--crystal-200)",
      }}
    >
      {/* Background */}
      {bg && (
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={bg}
            alt=""
            fill
            sizes="(min-width: 1280px) 380px, (min-width: 768px) 50vw, 90vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/50 to-zinc-950/10" />
        </div>
      )}

      {/* Decorative icon (no-image cards) */}
      {!bg && CategoryIcon && (
        <CategoryIcon
          aria-hidden
          strokeWidth={0.6}
          className="text-primary/[0.07] pointer-events-none absolute -right-4 bottom-0 h-36 w-36 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
        />
      )}

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-5">
        {/* Top row: icon + category */}
        <div className="flex items-center gap-3">
          {CategoryIcon && (
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
              bg
                ? "bg-white/15 text-white ring-1 ring-white/20 backdrop-blur-sm group-hover:bg-primary"
                : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
            }`}>
              <CategoryIcon className="h-4 w-4" strokeWidth={1.75} />
            </div>
          )}
          <p className={`text-[10px] font-bold tracking-[0.14em] uppercase ${bg ? "text-white/70" : "text-primary/60"}`}>
            {industry.category}
          </p>
        </div>

        {/* Bottom: title + desc + arrow */}
        <div>
          <h3 className={`text-lg font-bold leading-snug tracking-tight ${bg ? "text-white" : "text-zinc-900"}`}>
            {industry.title}
          </h3>
          <p className={`mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed ${bg ? "text-white/80" : "text-zinc-500"}`}>
            {desc}
          </p>
          <div className={`mt-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${bg ? "text-white/90" : "text-primary"}`}>
            <span>Explore</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main section
// ─────────────────────────────────────────────────────────────────────────────
export function ApplicationsTabsSection() {
  const [activeSlug, setActiveSlug] = useState(applications[0].slug);

  const active = applications.find((a) => a.slug === activeSlug) ?? applications[0];
  const relatedIndustries = industries.filter((i) =>
    i.relatedApplications?.includes(active.slug),
  );

  // The panel height is fixed — both columns always the same height
  const PANEL_HEIGHT = 640;

  return (
    <section
      aria-labelledby="industries-heading"
      className="relative overflow-hidden border-t py-16 md:py-20 lg:py-24"
      style={{
        background: "linear-gradient(180deg,#ffffff 0%,var(--crystal-50) 100%)",
        borderColor: "var(--crystal-200)",
      }}
    >
      {/* Subtle background glows */}
      <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-primary/[0.035] blur-[80px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full bg-primary/[0.03] blur-[80px]" />

      <div className="relative mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">

        {/* ── Section header ── */}
        <div className="mb-12 md:mb-16">
          <Reveal>
            <div className="mb-3 flex items-center gap-2.5">
              <div className="h-[3px] w-8 rounded-full bg-primary" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-primary uppercase">Industries</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="industries-heading" className="text-3xl font-extrabold leading-[1.1] tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
              Where these problems{" "}
              <span className="text-primary">actually show up</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-zinc-500 md:text-lg">
              Select a root cause on the left — the industries it affects appear on the right.
            </p>
          </Reveal>
        </div>

        {/* ── Main two-column layout ── */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-6">

          {/* ══ LEFT: Tab selector — FIXED HEIGHT to match right panel ══ */}
          <Reveal delay={0.2} className="shrink-0 lg:w-[340px] xl:w-[380px]">
            <div
              className="flex flex-col overflow-hidden rounded-2xl border"
              style={{
                height: `${PANEL_HEIGHT}px`,
                borderColor: "var(--crystal-200)",
                background: "linear-gradient(165deg,#ffffff 40%,var(--crystal-50) 100%)",
                boxShadow: "0 4px 24px -6px rgba(49,103,91,0.07),0 1px 4px rgba(0,0,0,0.04)",
              }}
            >
              {/* Header */}
              <div className="border-b px-5 py-4" style={{ borderColor: "var(--crystal-200)" }}>
                <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase">Root cause</p>
              </div>

              {/* Tab list — fills remaining height with equal-height rows */}
              <div
                role="tablist"
                aria-orientation="vertical"
                className="flex flex-1 flex-col"
              >
                {applications.map((app, index) => {
                  const isActive = app.slug === activeSlug;
                  const Icon = app.icon;
                  return (
                    <button
                      key={app.slug}
                      type="button"
                      role="tab"
                      id={`ind-tab-${app.slug}`}
                      aria-controls="ind-panel"
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveSlug(app.slug)}
                      onKeyDown={(e) => {
                        let next = index;
                        if (e.key === "ArrowDown") next = (index + 1) % applications.length;
                        else if (e.key === "ArrowUp") next = (index - 1 + applications.length) % applications.length;
                        else if (e.key === "Home") next = 0;
                        else if (e.key === "End") next = applications.length - 1;
                        else return;
                        e.preventDefault();
                        const a = applications[next];
                        setActiveSlug(a.slug);
                        document.getElementById(`ind-tab-${a.slug}`)?.focus();
                      }}
                      className={`group relative flex flex-1 items-center gap-3.5 border-b px-5 text-left transition-all duration-200 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40 ${
                        isActive ? "bg-primary/[0.04]" : "hover:bg-white/70"
                      }`}
                      style={{ borderColor: "var(--crystal-200)" }}
                    >
                      {/* Active left accent bar */}
                      {isActive && (
                        <motion.span
                          layoutId="tab-accent"
                          className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-primary"
                          style={{ boxShadow: "0 0 10px rgba(50,182,153,0.4)" }}
                          transition={{ type: "spring", stiffness: 400, damping: 35 }}
                        />
                      )}

                      {/* Icon */}
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                        isActive ? "bg-primary text-white shadow-md shadow-primary/30" : "bg-primary/8 text-primary/60 group-hover:bg-primary/15 group-hover:text-primary"
                      }`}>
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </div>

                      {/* Text */}
                      <div className="min-w-0 flex-1">
                        <p className={`text-[13.5px] font-bold leading-tight tracking-tight transition-colors ${
                          isActive ? "text-zinc-900" : "text-zinc-500 group-hover:text-zinc-800"
                        }`}>
                          {app.title}
                        </p>
                        <p className={`mt-0.5 text-[11px] font-medium transition-colors ${
                          isActive ? "text-primary" : "text-zinc-400 group-hover:text-zinc-500"
                        }`}>
                          {app.category}
                        </p>
                      </div>

                      {/* Arrow */}
                      <ArrowRight className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 ${
                        isActive ? "text-primary opacity-100" : "text-zinc-300 opacity-0 group-hover:opacity-70 group-hover:translate-x-0.5"
                      }`} />
                    </button>
                  );
                })}
              </div>

              {/* Footer */}
              <Link
                href="/industries"
                className="group flex items-center justify-center gap-1.5 border-t py-3 text-[11px] font-bold uppercase tracking-wider text-zinc-400 transition-colors hover:text-primary"
                style={{ borderColor: "var(--crystal-200)" }}
              >
                All industries
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>

          {/* ══ RIGHT: Industry cards panel — same fixed height, cards crossfade ══ */}
          <Reveal delay={0.3} className="min-w-0 flex-1">
            <div
              id="ind-panel"
              role="tabpanel"
              aria-labelledby={`ind-tab-${active.slug}`}
              className="relative overflow-hidden rounded-2xl border"
              style={{
                height: `${PANEL_HEIGHT}px`,
                borderColor: "var(--crystal-200)",
                background: "linear-gradient(145deg,#ffffff 40%,var(--crystal-50) 100%)",
                boxShadow: "0 4px 24px -6px rgba(49,103,91,0.07),0 1px 4px rgba(0,0,0,0.04)",
              }}
            >
              {/* Panel header — always visible, never shifts */}
              <div
                className="flex items-center justify-between border-b px-6 py-4"
                style={{ borderColor: "var(--crystal-200)" }}
              >
                <div className="flex items-center gap-2">
                  <active.icon className="h-4 w-4 text-primary" strokeWidth={1.75} />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={active.slug}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="text-[13px] font-bold text-zinc-700"
                    >
                      {active.title}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${active.slug}-count`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-full px-2.5 py-1 text-[10px] font-bold text-primary"
                    style={{ background: "var(--crystal-100)", border: "1px solid var(--crystal-300)" }}
                  >
                    {relatedIndustries.length} {relatedIndustries.length === 1 ? "industry" : "industries"}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Card grid — absolute-positioned, crossfades between tab changes */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="absolute inset-x-0 bottom-0 overflow-y-auto p-5 scrollbar-hide"
                  style={{ top: "57px" }} /* header height */
                >
                  {relatedIndustries.length === 0 ? (
                    <div className="flex h-full items-center justify-center">
                      <div className="text-center">
                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/8 text-primary">
                          <active.icon className="h-5 w-5" strokeWidth={1.5} />
                        </div>
                        <p className="text-sm font-semibold text-zinc-600">No industries listed yet</p>
                        <p className="mt-1 text-xs text-zinc-400">
                          <Link href="/contact" className="text-primary underline underline-offset-2">Contact us</Link> to discuss your sector.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className={`grid gap-4 ${relatedIndustries.length <= 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
                      {relatedIndustries.map((industry) => (
                        <IndustryCard key={industry.slug} industry={industry} />
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
