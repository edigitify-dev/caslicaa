"use client";




import { CmsText, CmsLink as Link } from "@/components/cms/content";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { ChevronDown, Factory } from "lucide-react";

import {
  applications,
  getApplicationBySlug,
  slugify,
} from "@/config/applications";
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
    return industries.filter((industry) =>
      industry.relatedApplications?.includes(active),
    );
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
      <div className="sticky top-[68px] z-30 mb-8 w-full border-b border-zinc-200/80 bg-zinc-50/95 py-3 backdrop-blur-md md:top-[72px] md:mb-12 md:py-4">
        <div className="scrollbar-hide mx-auto flex max-w-[1800px] gap-2 overflow-x-auto px-5 sm:px-6 md:px-12 lg:px-24">
          {[{ slug: SHOW_ALL, title: SHOW_ALL }, ...applications].map((tab) => {
            const isActive = active === tab.slug;
            const count =
              tab.slug === SHOW_ALL
                ? industries.length
                : (counts.get(tab.slug) ?? 0);

            return (
              <button
                key={tab.slug}
                onClick={() => setActive(tab.slug)}
                className={`relative shrink-0 rounded-xl px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 border ${
                  isActive
                    ? "border-zinc-900 bg-zinc-900 text-white shadow-2xs"
                    : "border-zinc-200/80 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
                }`}
              >
                <span>
                  <CmsText>{tab.title}</CmsText>
                  <span
                    className={`ml-1.5 tabular-nums ${isActive ? "text-zinc-300" : "text-zinc-400"}`}
                  >
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        <motion.div layout className="flex flex-col gap-3 sm:gap-4">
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
            <CmsText>No industries in this category yet.</CmsText>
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

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
        isOpen
          ? "border-zinc-300 shadow-sm"
          : "border-zinc-200/80 shadow-2xs hover:border-zinc-300 hover:shadow-xs"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-zinc-50/50 md:gap-5 md:p-6"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors md:h-12 md:w-12">
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </div>

        <div className="min-w-0 flex-1">
          <span className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
            <CmsText>{industry.category}</CmsText>
          </span>
          <h3 className="mt-0.5 text-base font-semibold tracking-tight text-zinc-900 md:text-lg">
            <CmsText>{industry.title}</CmsText>
          </h3>
          <p className="mt-1 hidden text-xs leading-relaxed text-zinc-500 sm:line-clamp-1 sm:block sm:text-sm">
            <CmsText>{industry.description}</CmsText>
          </p>
        </div>

        <span className="hidden shrink-0 text-xs font-medium text-zinc-400 md:inline-block">
          {industry.subApplications.length}
          <CmsText> applications</CmsText>
        </span>

        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? "bg-zinc-100 text-zinc-900" : "text-zinc-400"}`}>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-zinc-900" : ""
            }`}
          />
        </div>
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
            <div className="border-t border-zinc-100 px-5 pt-5 pb-6 md:px-7 md:pb-7">
              <p className="mb-5 text-sm leading-relaxed text-zinc-500 sm:hidden">
                <CmsText>{industry.description}</CmsText>
              </p>

              <div>
                <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  <CmsText>Process & Facility Applications</CmsText>
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {industry.subApplications.map((item) => (
                    <li key={item}>
                      <Link
                        href={`/applications/${slugify(item)}`}
                        className="inline-flex items-center text-xs font-medium text-zinc-700 transition-colors hover:text-primary sm:text-sm"
                      >
                        <CmsText>{item}</CmsText>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {industry.relatedApplications &&
                industry.relatedApplications.length > 0 && (
                  <div className="mt-6 border-t border-zinc-100 pt-6">
                    <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                      <CmsText>Related Engineering Applications</CmsText>
                    </h4>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {industry.relatedApplications.map((slug) => {
                        const application = getApplicationBySlug(slug);
                        if (!application) return null;

                        return (
                          <Link
                            key={slug}
                            href={`/applications/${slug}`}
                            className="block rounded-xl border border-zinc-200/80 bg-zinc-50/60 px-4 py-2.5 text-xs font-medium text-zinc-800 transition-all duration-200 hover:border-zinc-300 hover:bg-white hover:text-primary hover:shadow-2xs sm:text-sm"
                          >
                            <CmsText>{application.title}</CmsText>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

              {industry.callout && (
                <div className="mt-6 rounded-r-xl border-l-2 border-primary/70 bg-zinc-50/80 py-3.5 pr-5 pl-4">
                  <p className="text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    <span className="font-semibold text-zinc-900">
                      <CmsText>{industry.callout.title}</CmsText>
                      <CmsText>: </CmsText>
                    </span>
                    <CmsText>{industry.callout.description}</CmsText>
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-4 border-t border-zinc-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-zinc-500 sm:text-sm">
                  <CmsText>{industry.cta}</CmsText>
                </p>
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-2 text-xs font-semibold text-zinc-800 shadow-2xs transition-all hover:border-primary hover:text-primary hover:bg-zinc-50"
                >
                  <CmsText>Get in Touch</CmsText>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
