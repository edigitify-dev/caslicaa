"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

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

/**
 * Card copy. Looked up by industry title (lowercased).
 * If your industry config already has a `description`, that wins.
 * Anything not listed here falls back to `fallbackCopy()` below.
 */
const INDUSTRY_COPY: Record<string, string> = {
  pharmaceutical:
    "Maintains optimal humidity for stable, high-quality pharma production, protecting sensitive ingredients, preventing tablet degradation and keeping cleanrooms within the strict environmental limits that regulators require.",
  "ice cream":
    "Prevents condensation and frost on production lines and cold stores, keeping products fresh, protecting packaging and maintaining the smooth texture customers expect from every batch.",
  "indoor swimming pools":
    "Controls moisture in pool halls to prevent structural damage, stop condensation on glass and ceilings, and keep indoor air comfortable and healthy for swimmers.",
  "cold storage":
    "Keeps warehouse air dry so frost, ice build-up and wet floors never slow operations, while protecting stored goods and keeping staff safe.",
  "food processing":
    "Holds humidity steady across production lines to protect shelf life, prevent mould growth and surface moisture, and keep hygiene standards consistent from batch to batch.",
  "data centres":
    "Protects servers and switchgear from moisture that causes short circuits and corrosion, helping data halls stay within safe humidity ranges and avoid costly downtime.",
  museums:
    "Stabilises the air around artefacts and archives to slow decay, warping and mould, preserving valuable collections and delicate materials for future generations.",
  warehousing:
    "Keeps stored goods and packaging dry through humid seasons, preventing mould, rust and damaged stock so inventory stays sellable and shipments arrive in perfect condition.",
  "water treatment":
    "Stops damp air from corroding pumps, control panels and pipework in treatment plants, extending equipment life and reducing unplanned maintenance and costly shutdowns.",
  marine:
    "Defends hulls, cargo holds and onboard equipment against salt-laden humid air, reducing corrosion and moisture damage so vessels and cargo stay in good condition.",
  chemicals:
    "Keeps chemical plants and bagging areas dry, preventing caked fertilizer, corroded control equipment and spoiled product so operations stay safe, consistent and efficient.",
  power:
    "Keeps switchgear rooms, turbine halls and control equipment dry to avoid insulation failure, corrosion and outages across power generation and transmission infrastructure.",
  "it, data centres & telecom":
    "Protects dense, high-value electronics in server rooms and telecom sites from condensation and corrosion, keeping equipment reliable and avoiding costly downtime.",
  textiles:
    "Controls moisture content in fibre and fabric to keep weight, strength and colour consistent, preventing mildew and quality losses during storage and processing.",
};

const CATEGORY_COPY: Array<[RegExp, (title: string) => string]> = [
  [
    /life|pharma|health|medic/i,
    (t) =>
      `Keeps humidity tightly controlled in ${t.toLowerCase()} to protect sensitive products and processes, maintain consistent quality and meet strict environmental and regulatory requirements.`,
  ],
  [
    /food|beverage|agri/i,
    (t) =>
      `Removes excess moisture in ${t.toLowerCase()} to keep products fresh, safe and consistent, preventing condensation, mould and spoilage while protecting shelf life.`,
  ],
  [
    /commercial|hospitality|building|real/i,
    (t) =>
      `Manages moisture in ${t.toLowerCase()} to protect the building, prevent condensation and mould, and keep indoor air comfortable for occupants and visitors alike.`,
  ],
  [
    /industr|manufact|energy|power|chem/i,
    (t) =>
      `Cuts moisture-related downtime in ${t.toLowerCase()} by protecting equipment, materials and finished goods from corrosion, condensation and damp, so production stays reliable.`,
  ],
  [
    /storage|logistic|ware|transport/i,
    (t) =>
      `Keeps stored goods in ${t.toLowerCase()} dry, so stock stays sellable and packaging stays intact, preventing mould, rust and moisture damage throughout the year.`,
  ],
];

function fallbackCopy(title: string, category: string) {
  const match = CATEGORY_COPY.find(([re]) => re.test(category));
  return match
    ? match[1](title)
    : `Controls humidity in ${title.toLowerCase()} to protect products, equipment and people, preventing condensation, corrosion and mould while keeping conditions stable, safe and efficient.`;
}

function trimWords(text: string, max = 25) {
  const words = text.trim().split(/\s+/);
  return words.length <= max
    ? text.trim()
    : words
        .slice(0, max)
        .join(" ")
        .replace(/[,;:(\-]+$/, "") + "…";
}

type IndustryExtras = { description?: string; image?: string };

export function ApplicationsTabsSection() {
  const [activeSlug, setActiveSlug] = useState(applications[0].slug);

  const active =
    applications.find((app) => app.slug === activeSlug) ?? applications[0];
  const relatedIndustries = industries.filter((industry) =>
    industry.relatedApplications?.includes(active.slug),
  );

  return (
    <section className="relative overflow-hidden border-t border-black/5 bg-white py-16 md:py-20 lg:py-24">
      {/* soft background accents */}
      <div
        aria-hidden
        className="bg-primary/[0.04] pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-16 right-10 hidden h-40 w-56 [background-image:radial-gradient(rgba(0,0,0,0.12)_1px,transparent_1px)] [background-size:22px_22px] opacity-60 md:block"
      />

      <div className="relative mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="mb-12 max-w-4xl md:mb-14">
          <Reveal>
            <div className="bg-primary mb-8 h-[3px] w-16 rounded-full" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mb-3 text-4xl leading-[1.05] font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
              Industries
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-2xl text-base leading-relaxed font-medium text-zinc-600 md:text-lg">
              Pick a root cause to see the industries where it shows up.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: root-cause index */}
          <Reveal delay={0.25} className="lg:col-span-5">
            <div
              className="flex flex-col"
              role="tablist"
              aria-orientation="vertical"
            >
              {applications.map((app, index) => {
                const isActive = app.slug === activeSlug;
                return (
                  <button
                    key={app.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSlug(app.slug)}
                    className={`group focus-visible:ring-primary/40 relative flex w-full items-center gap-5 rounded-2xl px-5 py-5 text-left transition-all duration-300 focus-visible:ring-2 focus-visible:outline-none md:py-[22px] ${
                      isActive
                        ? "bg-primary/[0.08] shadow-primary/10 shadow-lg"
                        : "mx-2 w-[calc(100%-1rem)] border-b border-black/10 px-3 hover:bg-zinc-50"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-application-index"
                        className="bg-primary absolute inset-y-3 left-0 z-0 w-1 rounded-full shadow-[0_0_12px_rgba(50,182,153,0.35)]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 34,
                        }}
                      />
                    )}

                    <span className="text-primary/70 group-hover:text-primary shrink-0 text-sm font-bold tabular-nums transition-colors">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="group-hover:text-primary flex-1 text-lg font-bold tracking-tight text-zinc-800 transition-colors md:text-xl">
                      {app.title}
                    </span>

                    {isActive && (
                      <ArrowRight className="text-primary h-5 w-5 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: detail panel, height-locked to the index list */}
          <Reveal delay={0.35} className="relative lg:col-span-7">
            <div className="rounded-[2rem] border border-black/5 bg-white shadow-xl shadow-zinc-900/[0.04] lg:sticky lg:top-32">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex flex-col p-6 md:p-8"
                >
                  <span className="mb-4 shrink-0 text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    Shows up in
                  </span>

                  <div className="grid grid-cols-1 content-start gap-4 sm:grid-cols-2">
                    {relatedIndustries.map((industry, index) => {
                      const CategoryIcon = categoryIcons[industry.category];
                      const extras = industry as typeof industry &
                        IndustryExtras;
                      const backgroundImage =
                        industryCardBackgrounds[industry.slug] || extras.image;
                      const description = trimWords(
                        INDUSTRY_COPY[industry.title.toLowerCase()] ??
                          extras.description ??
                          fallbackCopy(
                            industry.title,
                            String(industry.category),
                          ),
                      );
                      const isLastOdd =
                        relatedIndustries.length % 2 === 1 &&
                        index === relatedIndustries.length - 1;

                      return (
                        <Link
                          key={industry.slug}
                          href={`/industries/${industry.slug}`}
                          className={`group border-primary/10 hover:border-primary/30 hover:shadow-primary/10 focus-visible:ring-primary/40 relative flex min-h-[236px] overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-lg focus-visible:ring-2 focus-visible:outline-none ${
                            isLastOdd ? "sm:col-span-2" : ""
                          } ${backgroundImage ? "" : "from-primary/[0.06] bg-gradient-to-br via-white to-white"}`}
                        >
                          {/* Topic-matched image fills the card behind its copy. */}
                          <div
                            aria-hidden
                            className="pointer-events-none absolute inset-0"
                          >
                            {backgroundImage ? (
                              <Image
                                src={backgroundImage}
                                alt=""
                                fill
                                sizes="(min-width: 1024px) 30vw, 60vw"
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            ) : null}
                            {backgroundImage ? (
                              <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-zinc-950/55 to-zinc-950/20 transition-colors group-hover:from-zinc-950/85 group-hover:via-zinc-950/60" />
                            ) : (
                              CategoryIcon && (
                                <CategoryIcon
                                  strokeWidth={0.75}
                                  className="text-primary/[0.08] absolute top-1/2 -right-4 h-44 w-44 -translate-y-1/2 transition-transform duration-500 ease-out group-hover:scale-110"
                                />
                              )
                            )}
                          </div>

                          {/* Content */}
                          <div className="relative z-10 flex h-full w-full flex-col p-5">
                            <div className="flex max-w-[80%] items-start gap-3.5">
                              <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${backgroundImage ? "group-hover:bg-primary bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"}`}
                              >
                                {CategoryIcon && (
                                  <CategoryIcon
                                    className="h-5 w-5"
                                    strokeWidth={1.75}
                                  />
                                )}
                              </div>
                              <div className="min-w-0 pt-0.5">
                                <h3
                                  className={`text-lg leading-tight font-bold ${backgroundImage ? "text-white drop-shadow-sm" : "text-zinc-900"}`}
                                >
                                  {industry.title}
                                </h3>
                                <p
                                  className={`mt-1 text-xs font-semibold tracking-wider uppercase ${backgroundImage ? "text-white/75" : "text-primary/70"}`}
                                >
                                  {industry.category}
                                </p>
                              </div>
                            </div>

                            <p
                              className={`mt-3 mb-4 max-w-[85%] shrink-0 text-sm leading-relaxed font-medium ${backgroundImage ? "text-white/90 drop-shadow-sm" : "text-zinc-600"}`}
                            >
                              {description}
                            </p>

                            <span
                              className={`mt-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${backgroundImage ? "group-hover:bg-primary bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"}`}
                            >
                              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
