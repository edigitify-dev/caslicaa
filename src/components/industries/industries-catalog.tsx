"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Factory, Info } from "lucide-react";

import { applications, getApplicationBySlug, slugify } from "@/config/applications";
import { categoryIcons, industries } from "@/config/industries";

const SHOW_ALL = "Show All";

export function IndustriesCatalog() {
  const [active, setActive] = useState<string>(SHOW_ALL);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const industry of industries) {
      for (const slug of industry.relatedApplications ?? []) {
        map.set(slug, (map.get(slug) ?? 0) + 1);
      }
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (active === SHOW_ALL) return industries;
    return industries.filter((industry) => industry.relatedApplications?.includes(active));
  }, [active]);

  const toggle = (slug: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  return (
    <div className="relative z-10">
      {/* Filter Tabs — full-bleed band, content aligned to the page grid */}
      <div className="sticky top-16 z-30 mb-12 w-full border-b border-black/5 bg-zinc-50/90 py-5 backdrop-blur-md md:top-20 md:mb-16">
        <div className="scrollbar-hide mx-auto flex max-w-[1800px] gap-2 overflow-x-auto px-6 md:px-12 lg:px-24">
          {[{ slug: SHOW_ALL, title: SHOW_ALL }, ...applications].map((tab) => {
            const isActive = active === tab.slug;
            const count = tab.slug === SHOW_ALL ? industries.length : (counts.get(tab.slug) ?? 0);

            return (
              <button
                key={tab.slug}
                onClick={() => setActive(tab.slug)}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 md:px-5 md:text-xs ${
                  isActive ? "text-white" : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-industry-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-lg shadow-primary/25"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {tab.title}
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
        <motion.div layout className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((industry) => (
              <IndustryCard
                key={industry.slug}
                industry={industry}
                isOpen={expanded.has(industry.slug)}
                onToggle={() => toggle(industry.slug)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-24 text-center text-zinc-500">
            No industries in this category yet.
          </div>
        )}
      </div>
    </div>
  );
}

function IndustryCard({
  industry,
  isOpen,
  onToggle,
}: {
  industry: (typeof industries)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const Icon = categoryIcons[industry.category] ?? Factory;
  const primaryApp = industry.relatedApplications?.[0]
    ? getApplicationBySlug(industry.relatedApplications[0])
    : null;
  const industryImg = primaryApp?.image || "/new/factory.png";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition-colors duration-300 ${
        isOpen ? "border-primary/20 shadow-lg shadow-primary/5" : "border-black/5"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-4 p-5 text-left md:gap-6 md:p-7"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary md:h-14 md:w-14">
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </div>

        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary/70 md:text-[11px]">
            {industry.category}
          </span>
          <h3 className="mt-0.5 text-base font-bold tracking-tight text-zinc-900 md:text-lg">
            {industry.title}
          </h3>
          <p className="mt-1 hidden text-sm leading-relaxed text-zinc-500 sm:block sm:line-clamp-1">
            {industry.description}
          </p>
        </div>

        <span className="hidden shrink-0 text-xs font-semibold text-zinc-400 md:inline-block">
          {industry.subApplications.length} application
          {industry.subApplications.length === 1 ? "" : "s"}
        </span>

        <ChevronDown
          className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-black/5 px-5 pb-6 pt-5 md:px-7 md:pb-8">
              {/* High-Resolution Industrial Showcase Banner */}
              <div className="mb-6 relative aspect-[21/9] sm:aspect-[24/8] w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-sm bg-zinc-950">
                <Image
                  src={industryImg}
                  alt={industry.title}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-xs font-semibold text-white/90 drop-shadow-md">
                  {industry.title} · Engineered Moisture Control Environment
                </div>
              </div>

              <p className="mb-5 text-sm leading-relaxed text-zinc-500 sm:hidden">
                {industry.description}
              </p>

              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
                Sub-Applications
              </h4>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                {industry.subApplications.map((item) => (
                  <li key={item}>
                    <Link
                      href={`/applications/${slugify(item)}`}
                      className="group inline-flex items-center gap-2.5 text-sm font-semibold text-zinc-700 hover:text-primary transition-colors"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary group-hover:scale-125 transition-transform" />
                      <span>{item}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all text-primary" />
                    </Link>
                  </li>
                ))}
              </ul>

              {industry.relatedApplications && industry.relatedApplications.length > 0 && (
                <div className="mt-6">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Related Applications
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {industry.relatedApplications.map((slug) => {
                      const application = getApplicationBySlug(slug);
                      if (!application) return null;
                      const AppIcon = application.icon;

                      return (
                        <Link
                          key={slug}
                          href={`/applications/${slug}`}
                          className="group inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 py-2 pl-2 pr-4 text-xs font-bold text-primary transition-all hover:border-primary/30 hover:bg-primary/10 md:text-sm"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                            <AppIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </span>
                          {application.title}
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-all -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {industry.callout && (
                <div className="mt-6 flex gap-3 rounded-2xl border border-primary/10 bg-primary/5 p-4 md:p-5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                  <p className="text-sm leading-relaxed text-zinc-700">
                    <span className="font-bold text-zinc-900">{industry.callout.title}: </span>
                    {industry.callout.description}
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-4 border-t border-black/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-medium leading-relaxed text-zinc-600">
                  {industry.cta}
                </p>
                <Link
                  href="/contact"
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/20 transition-all hover:bg-primary-hover hover:shadow-primary/40"
                >
                  Get in Touch
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
