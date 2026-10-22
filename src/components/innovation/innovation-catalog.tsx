"use client";




import { CmsText, CmsImage as Image } from "@/components/cms/content";
import { useMemo, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Zap, SlidersHorizontal } from "lucide-react";

import {
  innovations,
  innovationStatuses,
  type InnovationStatus,
} from "@/config/innovations";

const tabs = ["All", ...innovationStatuses] as const;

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
      {/* Sticky Filter Header - Pure White Background */}
      <div className="sticky top-[68px] z-30 mb-8 w-full border-b border-zinc-200/80 bg-white/95 py-3 backdrop-blur-md md:top-[72px] md:mb-14 md:py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="text-[10px] font-extrabold tracking-wider text-zinc-400 uppercase sm:text-xs">
            <CmsText>Filter Breakthroughs</CmsText>
          </div>

          <div className="scrollbar-hide flex w-full gap-2 overflow-x-auto sm:w-auto">
            {tabs.map((tab) => {
              const isActive = active === tab;
              const count =
                tab === "All" ? innovations.length : (counts.get(tab) ?? 0);

              return (
                <button
                  key={tab}
                  onClick={() => setActive(tab)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-primary text-white shadow-xs"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-900"
                  }`}
                >
                  <span>
                    <CmsText>{tab}</CmsText>
                    <span
                      className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-zinc-200 text-zinc-600"
                      }`}
                    >
                      <CmsText>{count}</CmsText>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          layout
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <InnovationCard key={item.slug} item={item} />
            ))}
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

function InnovationCard({ item }: { item: (typeof innovations)[number] }) {
  const Icon = item.icon;
  const proven = item.status === "Proven in Field";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group hover:border-primary/40 relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-6"
    >
      <div>
        {/* Card Header Showcase Image */}
        <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-950">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center opacity-90 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/30 via-transparent to-transparent" />

          {/* Top Left Category Pill */}
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-zinc-900 shadow-xs backdrop-blur-md">
            <Icon className="text-primary h-3.5 w-3.5" />
            <CmsText>{item.category}</CmsText>
          </div>

          {/* Top Right Status Badge */}
          <div className="absolute top-3 right-3">
            {proven ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs backdrop-blur-md">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <CmsText>Proven</CmsText>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/90 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs backdrop-blur-md">
                <Zap className="h-3.5 w-3.5" />
                <CmsText>Launching</CmsText>
              </span>
            )}
          </div>
        </div>

        {/* Card Title & Description */}
        <h3 className="group-hover:text-primary text-xl font-bold tracking-tight text-zinc-900 transition-colors">
          <CmsText>{item.title}</CmsText>
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
          <CmsText>{item.description}</CmsText>
        </p>

        {/* Technical Note (if available) */}
        {item.technicalNote && (
          <div className="mt-4 rounded-xl border border-zinc-100 bg-zinc-50/80 p-3 text-xs text-zinc-600">
            <span className="block font-bold text-zinc-900">
              <CmsText>Engineering Note:</CmsText>
            </span>
            <span className="mt-0.5 block leading-relaxed">
              <CmsText>{item.technicalNote}</CmsText>
            </span>
          </div>
        )}
      </div>

      {/* Card Bottom Impact Metric */}
      {item.stat && (
        <div className="border-primary/10 bg-primary/5 mt-5 rounded-xl border p-3.5">
          <div className="text-primary flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase">
            <Zap className="h-3 w-3" />
            <CmsText>Measured Field Impact</CmsText>
          </div>
          <span className="mt-1 block text-xs font-bold text-zinc-900 sm:text-sm">
            <CmsText>{item.stat}</CmsText>
          </span>
        </div>
      )}
    </motion.div>
  );
}
