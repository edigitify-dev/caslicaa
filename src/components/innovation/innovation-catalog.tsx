"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Rocket } from "lucide-react";

import { innovations, innovationStatuses, type InnovationStatus } from "@/config/innovations";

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
      {/* Filter Tabs — full-bleed band, content aligned to the page grid */}
      <div className="sticky top-16 z-30 mb-12 w-full border-b border-black/5 bg-zinc-50/90 py-5 backdrop-blur-md md:top-20 md:mb-16">
        <div className="scrollbar-hide mx-auto flex max-w-[1800px] gap-2 overflow-x-auto px-6 md:px-12 lg:px-24">
          {tabs.map((tab) => {
            const isActive = active === tab;
            const count = tab === "All" ? innovations.length : (counts.get(tab) ?? 0);

            return (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 md:px-5 md:text-xs ${
                  isActive ? "text-white" : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-innovation-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-lg shadow-primary/25"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {tab}
                  <span className={`ml-1.5 ${isActive ? "text-white/70" : "text-zinc-400"}`}>
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <InnovationCard key={item.slug} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-24 text-center text-zinc-500">Nothing in this category yet.</div>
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
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-black/5 bg-white p-7 shadow-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/15 md:p-8"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/5 blur-2xl transition-transform duration-700 group-hover:scale-125" />

      <div className="relative z-10 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </div>

        {proven ? (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
            <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
            Proven in Field
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-light">
            <Rocket className="h-4 w-4" strokeWidth={2} />
            Launching
          </span>
        )}
      </div>

      <h3 className="relative z-10 mt-5 text-lg font-bold tracking-tight text-zinc-900 md:text-xl">
        {item.title}
      </h3>
      <p className="relative z-10 mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
        {item.description}
      </p>

      {item.stat && (
        <div className="relative z-10 mt-6 rounded-2xl border border-zinc-100 bg-zinc-50 p-4 transition-colors group-hover:bg-primary/5">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            Measured Impact
          </span>
          <span className="mt-1 block text-sm font-semibold text-zinc-900">{item.stat}</span>
        </div>
      )}
    </motion.div>
  );
}
