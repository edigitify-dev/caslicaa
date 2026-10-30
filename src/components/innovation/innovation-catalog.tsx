"use client";

import { CmsText, CmsImage as Image } from "@/components/cms/content";
import { useMemo, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import {
  innovations,
  innovationStatuses,
  type InnovationStatus,
} from "@/config/innovations";

const tabs = ["All", ...innovationStatuses] as const;

/**
 * Tint for each card's "Key impact" panel. Class names are written out in
 * full so Tailwind can detect them at build time.
 */
const accents = {
  green: {
    panel: "bg-gradient-to-r from-lime-50/90 via-emerald-50/70 to-white",
    bar: "from-lime-300 to-emerald-400",
    label: "text-emerald-700/70",
    ring: "group-hover/impact:ring-emerald-300",
  },
  blue: {
    panel: "bg-gradient-to-r from-sky-50/90 via-blue-50/70 to-white",
    bar: "from-sky-300 to-blue-500",
    label: "text-blue-700/70",
    ring: "group-hover/impact:ring-blue-300",
  },
  orange: {
    panel: "bg-gradient-to-r from-orange-50/90 via-amber-50/70 to-white",
    bar: "from-amber-300 to-orange-500",
    label: "text-orange-700/70",
    ring: "group-hover/impact:ring-orange-300",
  },
  violet: {
    panel: "bg-gradient-to-r from-violet-50/90 via-purple-50/70 to-white",
    bar: "from-violet-300 to-purple-500",
    label: "text-violet-700/70",
    ring: "group-hover/impact:ring-violet-300",
  },
  teal: {
    panel: "bg-gradient-to-r from-teal-50/90 via-emerald-50/70 to-white",
    bar: "from-teal-300 to-teal-500",
    label: "text-teal-700/70",
    ring: "group-hover/impact:ring-teal-300",
  },
  red: {
    panel: "bg-gradient-to-r from-rose-50/90 via-red-50/70 to-white",
    bar: "from-rose-300 to-red-500",
    label: "text-red-700/70",
    ring: "group-hover/impact:ring-red-300",
  },
} as const;

type AccentKey = keyof typeof accents;

const accentOrder: AccentKey[] = [
  "green",
  "blue",
  "orange",
  "violet",
  "teal",
  "red",
];

export function InnovationCatalog() {
  const [active, setActive] = useState<(typeof tabs)[number]>("All");

  const counts = useMemo(() => {
    const map = new Map<InnovationStatus, number>();
    for (const item of innovations) {
      map.set(item.status, (map.get(item.status) ?? 0) + 1);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (active === "All") return innovations;
    return innovations.filter((item) => item.status === active);
  }, [active]);

  return (
    <div className="relative z-10">
      {/* Header + filters */}
      <div className="mx-auto mb-10 flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:mb-14 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div className="max-w-3xl">
          <div className="text-primary flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase">
            <span aria-hidden className="bg-primary h-3.5 w-0.5 rounded-full" />
            <span className="text-zinc-500">
              <CmsText>Filter Breakthroughs</CmsText>
            </span>
          </div>

          <h2 className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
            <CmsText>Engineering Innovations</CmsText>{" "}
            <span className="font-medium text-zinc-500">
              <CmsText>for a More Efficient Tomorrow</CmsText>
            </span>
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-base">
            <CmsText>
              From next-gen rotors to advanced heat recovery systems — explore
              our latest breakthroughs in industrial dehumidification and energy
              efficiency.
            </CmsText>
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter innovations"
          className="scrollbar-hide -mx-4 flex gap-2.5 overflow-x-auto px-4 py-2 sm:mx-0 sm:px-0 lg:py-0"
        >
          {tabs.map((tab) => {
            const isActive = active === tab;
            const count =
              tab === "All" ? innovations.length : (counts.get(tab) ?? 0);

            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab)}
                className={`focus-visible:outline-primary inline-flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? "bg-primary border-primary shadow-primary/25 text-white shadow-lg"
                    : "border-zinc-200 bg-white text-zinc-600 shadow-sm hover:border-zinc-300 hover:text-zinc-900"
                }`}
              >
                <CmsText>{tab}</CmsText>
                <span
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-zinc-100 text-zinc-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const index = innovations.findIndex((i) => i.slug === item.slug);
              return (
                <InnovationCard
                  key={item.slug}
                  item={item}
                  accent={accents[accentOrder[index % accentOrder.length]]}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-sm text-zinc-500">
            <CmsText>No innovations found in this category.</CmsText>
          </div>
        )}
      </div>
    </div>
  );
}

function InnovationCard({
  item,
  accent,
}: {
  item: (typeof innovations)[number];
  accent: (typeof accents)[AccentKey];
}) {
  const [open, setOpen] = useState(false);
  const proven = item.status === "Proven in Field";
  const panelId = `impact-${item.slug}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgb(24_60_45/0.04),0_12px_32px_-12px_rgb(24_60_45/0.16)] ring-1 ring-zinc-200/60 transition-shadow duration-300 hover:shadow-[0_1px_2px_rgb(24_60_45/0.06),0_24px_48px_-16px_rgb(24_60_45/0.24)]"
    >
      {/* Image with diagonal corner cut */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute right-0 bottom-0 h-[38%] w-[38%] bg-white/75 backdrop-blur-[2px] [clip-path:polygon(100%_0,100%_100%,0_100%)]"
        />
      </div>

      {/* Copy */}
      <div className="flex flex-1 flex-col px-5 pt-5 pb-5 sm:px-6 sm:pb-6">
        <h3 className="text-lg leading-snug font-semibold tracking-tight text-zinc-950 sm:text-xl">
          <CmsText>{item.title}</CmsText>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-500">
          <CmsText>{item.description}</CmsText>
        </p>

        {/* Key impact */}
        {item.stat && (
          <div className="mt-auto pt-5">
            <div
              className={`group/impact relative overflow-hidden rounded-2xl ${accent.panel}`}
            >
              <div className="flex items-center gap-4 py-3.5 pr-3.5 pl-5">
                <span
                  aria-hidden
                  className={`absolute top-3.5 bottom-3.5 left-0 w-[3px] rounded-r-full bg-gradient-to-b ${accent.bar}`}
                />
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-[10px] font-semibold tracking-[0.18em] uppercase ${accent.label}`}
                  >
                    <CmsText>Key Impact</CmsText>
                  </div>
                  <p className="mt-1 text-sm leading-snug font-semibold text-zinc-900">
                    <CmsText>{item.stat}</CmsText>
                  </p>
                </div>

                {item.technicalNote && (
                  <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    aria-label={
                      open ? "Hide engineering note" : "Show engineering note"
                    }
                    className={`focus-visible:outline-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-zinc-900 shadow-sm ring-1 ring-zinc-200/80 transition-all duration-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 ${accent.ring}`}
                  >
                    <ArrowRight
                      className={`h-4 w-4 transition-transform duration-300 ${
                        open ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                )}
              </div>

              <AnimatePresence initial={false}>
                {open && item.technicalNote && (
                  <motion.div
                    id={panelId}
                    key="note"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-black/5 py-3 pr-5 pl-5 text-xs leading-relaxed text-zinc-600">
                      <span className="font-semibold text-zinc-900">
                        <CmsText>Engineering note:</CmsText>
                      </span>{" "}
                      <CmsText>{item.technicalNote}</CmsText>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}
