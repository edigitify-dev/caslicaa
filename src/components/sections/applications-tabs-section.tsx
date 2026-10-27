"use client";

import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";
import { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DropIcon } from "@phosphor-icons/react/dist/csr/Drop";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/csr/ShieldCheck";
import { WindIcon } from "@phosphor-icons/react/dist/csr/Wind";
import { VirusIcon } from "@phosphor-icons/react/dist/csr/Virus";
import { PackageIcon } from "@phosphor-icons/react/dist/csr/Package";
import { ThermometerColdIcon } from "@phosphor-icons/react/dist/csr/ThermometerCold";
import type { Icon } from "@phosphor-icons/react";

import { Reveal } from "@/components/motion/reveal";
import { applications } from "@/config/applications";
import { industries } from "@/config/industries";

const EASE = [0.16, 1, 0.3, 1] as const;

const rootCauseIcons: Record<string, Icon> = {
  "condensation-prevention": DropIcon,
  "corrosion-rust-control": ShieldCheckIcon,
  "product-drying": WindIcon,
  "mould-mildew-fungus-prevention": VirusIcon,
  "moisture-regain-prevention": PackageIcon,
  "ultra-low-dew-point-drying": ThermometerColdIcon,
};

const industryCardBackgrounds: Record<string, string> = {
  pharmaceutical: "/applications/cards/industry-pharmaceutical.png",
  "lithium-battery-dry-rooms":
    "/applications/cards/industry-lithium-battery.png",
  automotive: "/applications/cards/industry-automotive.png",
  "aviation-defence": "/applications/cards/industry-aviation-defence.png",
  "fertilizer-chemicals":
    "/applications/cards/industry-fertilizer-chemicals.png",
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

type IndustryExtras = { image?: string };

// ─────────────────────────────────────────────────────────────────────────────
// Grid layout helper — splits n cards into rows of max 3 and returns a
// 12-column span per card, so every row is fully filled (no empty space).
//   1 → 12          2 → 6+6          3 → 4+4+4
//   4 → 6+6 / 6+6   5 → 4+4+4 / 6+6  7 → 4+4+4 / 6+6 / 6+6
// ─────────────────────────────────────────────────────────────────────────────
function getGridLayout(n: number) {
  const rows = Math.max(1, Math.ceil(n / 3));
  const base = Math.floor(n / rows);
  const extra = n % rows;
  const spans: number[] = [];
  for (let r = 0; r < rows; r++) {
    const count = base + (r < extra ? 1 : 0);
    for (let c = 0; c < count; c++) spans.push(12 / count);
  }
  return { rows, spans };
}

// ─────────────────────────────────────────────────────────────────────────────
// Industry card — fills its grid cell on sm+, fixed 240px height on mobile
// ─────────────────────────────────────────────────────────────────────────────
function IndustryCard({
  industry,
  span,
}: {
  industry: (typeof industries)[0];
  span: number;
}) {
  const extras = industry as typeof industry & IndustryExtras;
  const bg = industryCardBackgrounds[industry.slug] || extras.image;

  return (
    <Link
      href={`/industries/${industry.slug}`}
      className={`group focus-visible:outline-primary relative flex h-60 overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 sm:[grid-column:span_var(--span)] sm:h-full ${
        bg ? "border-transparent" : "hover:border-primary/20"
      }`}
      style={
        {
          "--span": span,
          ...(bg
            ? {}
            : {
                background:
                  "linear-gradient(135deg,#ffffff 55%,var(--crystal-50) 100%)",
                borderColor: "var(--crystal-200)",
              }),
        } as React.CSSProperties
      }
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
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/20" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col justify-end p-5">
        {/* Bottom: title + arrow */}
        <div>
          <h3
            className={`text-xl leading-snug font-extrabold tracking-tight ${bg ? "text-white" : "text-zinc-900"}`}
          >
            <CmsText>{industry.title}</CmsText>
          </h3>
          <div
            className={`mt-3 flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase ${bg ? "text-white/90" : "text-primary"}`}
          >
            <span>
              <CmsText>Explore</CmsText>
            </span>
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

  const active =
    applications.find((a) => a.slug === activeSlug) ?? applications[0];
  const ActiveIcon = rootCauseIcons[active.slug] ?? DropIcon;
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
      <div
        aria-hidden
        className="bg-primary/[0.035] pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full blur-[80px]"
      />
      <div
        aria-hidden
        className="bg-primary/[0.03] pointer-events-none absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full blur-[80px]"
      />

      <div className="relative mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        {/* ── Section header ── */}
        <div className="mb-12 md:mb-16">
          <Reveal delay={0.1}>
            <h2
              id="industries-heading"
              className="text-3xl leading-[1.1] font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl"
            >
              <CmsText>Where these problems</CmsText>
              <CmsText> </CmsText>
              <span className="text-primary">
                <CmsText>actually show up</CmsText>
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-xl text-base leading-relaxed font-medium text-zinc-500 md:text-lg">
              <CmsText>
                Select a root cause on the left — the industries it affects
                appear on the right.
              </CmsText>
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
                background:
                  "linear-gradient(165deg,#ffffff 40%,var(--crystal-50) 100%)",
                boxShadow:
                  "0 4px 24px -6px rgba(49,103,91,0.07),0 1px 4px rgba(0,0,0,0.04)",
              }}
            >
              {/* Header */}
              <div
                className="border-b px-5 py-4"
                style={{ borderColor: "var(--crystal-200)" }}
              >
                <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase">
                  <CmsText>Root cause</CmsText>
                </p>
              </div>

              {/* Tab list — fills remaining height with equal-height rows */}
              <div
                role="tablist"
                aria-orientation="vertical"
                className="flex flex-1 flex-col"
              >
                {applications.map((app, index) => {
                  const isActive = app.slug === activeSlug;
                  const RootCauseIcon = rootCauseIcons[app.slug] ?? DropIcon;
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
                        if (e.key === "ArrowDown")
                          next = (index + 1) % applications.length;
                        else if (e.key === "ArrowUp")
                          next =
                            (index - 1 + applications.length) %
                            applications.length;
                        else if (e.key === "Home") next = 0;
                        else if (e.key === "End")
                          next = applications.length - 1;
                        else return;
                        e.preventDefault();
                        const a = applications[next];
                        setActiveSlug(a.slug);
                        document.getElementById(`ind-tab-${a.slug}`)?.focus();
                      }}
                      className={`group focus-visible:ring-primary/40 relative flex flex-1 items-center gap-3.5 border-b px-5 text-left transition-all duration-200 last:border-b-0 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset ${
                        isActive ? "bg-primary/[0.04]" : "hover:bg-white/70"
                      }`}
                      style={{ borderColor: "var(--crystal-200)" }}
                    >
                      {/* Active left accent bar */}
                      {isActive && (
                        <motion.span
                          layoutId="tab-accent"
                          className="bg-primary absolute inset-y-3 left-0 w-[3px] rounded-r-full"
                          style={{ boxShadow: "0 0 10px rgba(50,182,153,0.4)" }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 35,
                          }}
                        />
                      )}

                      {/* Icon */}
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors duration-200 ring-inset ${
                          isActive
                            ? "bg-primary shadow-primary/20 text-white shadow-sm ring-white/15"
                            : "text-primary/80 ring-primary/15 group-hover:bg-primary/5 group-hover:text-primary bg-white"
                        }`}
                      >
                        <RootCauseIcon
                          aria-hidden="true"
                          size={26}
                          weight="duotone"
                        />
                      </div>

                      {/* Text */}
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-[13.5px] leading-tight font-bold tracking-tight transition-colors ${
                            isActive
                              ? "text-zinc-900"
                              : "text-zinc-500 group-hover:text-zinc-800"
                          }`}
                        >
                          <CmsText>{app.title}</CmsText>
                        </p>
                        <p
                          className={`mt-0.5 text-[11px] font-medium transition-colors ${
                            isActive
                              ? "text-primary"
                              : "text-zinc-400 group-hover:text-zinc-500"
                          }`}
                        >
                          <CmsText>{app.category}</CmsText>
                        </p>
                      </div>

                      {/* Arrow */}
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 ${
                          isActive
                            ? "text-primary opacity-100"
                            : "text-zinc-300 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-70"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Footer */}
              <Link
                href="/industries"
                className="group hover:text-primary flex items-center justify-center gap-1.5 border-t py-3 text-[11px] font-bold tracking-wider text-zinc-400 uppercase transition-colors"
                style={{ borderColor: "var(--crystal-200)" }}
              >
                <CmsText>All industries</CmsText>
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
                background:
                  "linear-gradient(145deg,#ffffff 40%,var(--crystal-50) 100%)",
                boxShadow:
                  "0 4px 24px -6px rgba(49,103,91,0.07),0 1px 4px rgba(0,0,0,0.04)",
              }}
            >
              {/* Panel header — always visible, never shifts */}
              <div
                className="flex items-center justify-between border-b px-6 py-4"
                style={{ borderColor: "var(--crystal-200)" }}
              >
                <div className="flex items-center gap-2">
                  <ActiveIcon
                    aria-hidden="true"
                    className="text-primary h-5 w-5"
                    weight="duotone"
                  />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={active.slug}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="text-[13px] font-bold text-zinc-700"
                    >
                      <CmsText>{active.title}</CmsText>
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
                    className="text-primary rounded-full px-2.5 py-1 text-[10px] font-bold"
                    style={{
                      background: "var(--crystal-100)",
                      border: "1px solid var(--crystal-300)",
                    }}
                  >
                    {relatedIndustries.length}{" "}
                    <CmsText>
                      {relatedIndustries.length === 1
                        ? "industry"
                        : "industries"}
                    </CmsText>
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
                  className="scrollbar-hide absolute inset-x-0 bottom-0 overflow-y-auto p-5"
                  style={{ top: "57px" }} /* header height */
                >
                  {relatedIndustries.length === 0 ? (
                    <div className="flex h-full items-center justify-center">
                      <div className="text-center">
                        <div className="bg-primary/8 text-primary mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl">
                          <ActiveIcon
                            aria-hidden="true"
                            className="h-6 w-6"
                            weight="duotone"
                          />
                        </div>
                        <p className="text-sm font-semibold text-zinc-600">
                          <CmsText>No industries listed yet</CmsText>
                        </p>
                        <p className="mt-1 text-xs text-zinc-400">
                          <Link
                            href="/contact"
                            className="text-primary underline underline-offset-2"
                          >
                            <CmsText>Contact us</CmsText>
                          </Link>
                          <CmsText> to discuss your sector.</CmsText>
                        </p>
                      </div>
                    </div>
                  ) : (
                    (() => {
                      const { rows, spans } = getGridLayout(
                        relatedIndustries.length,
                      );
                      return (
                        <div
                          className="grid grid-cols-1 gap-4 sm:min-h-full sm:grid-cols-12 sm:[grid-template-rows:repeat(var(--rows),minmax(180px,1fr))]"
                          style={{ "--rows": rows } as React.CSSProperties}
                        >
                          {relatedIndustries.map((industry, i) => (
                            <IndustryCard
                              key={industry.slug}
                              industry={industry}
                              span={spans[i]}
                            />
                          ))}
                        </div>
                      );
                    })()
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
