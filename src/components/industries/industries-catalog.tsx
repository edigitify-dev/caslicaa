"use client";




import { CmsText, CmsLink as Link } from "@/components/cms/content";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { ArrowUpRight, ChevronDown, Factory, Info } from "lucide-react";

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
      <div className="sticky top-[68px] z-30 mb-10 w-full border-b border-black/5 bg-zinc-50/95 py-3 backdrop-blur-md md:top-[72px] md:mb-16 md:py-5">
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
                className={`relative shrink-0 rounded-full px-4 py-2.5 text-[11px] font-bold tracking-wider whitespace-nowrap uppercase transition-colors duration-300 md:px-5 md:text-xs ${
                  isActive ? "text-white" : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-industry-pill"
                    className="bg-primary shadow-primary/25 absolute inset-0 -z-10 rounded-full shadow-lg"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  <CmsText>{tab.title}</CmsText>
                  <span
                    className={`ml-1.5 ${isActive ? "text-white/70" : "text-zinc-400"}`}
                  >
                    <CmsText>(</CmsText>
                    <CmsText>{count}</CmsText>
                    <CmsText>)</CmsText>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition-colors duration-300 ${
        isOpen
          ? "border-primary/20 shadow-primary/5 shadow-lg"
          : "border-black/5"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-4 p-5 text-left md:gap-6 md:p-7"
      >
        <div className="bg-primary/10 text-primary flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl md:h-14 md:w-14">
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </div>

        <div className="min-w-0 flex-1">
          <span className="text-primary/70 text-[10px] font-bold tracking-wider uppercase md:text-[11px]">
            <CmsText>{industry.category}</CmsText>
          </span>
          <h3 className="mt-0.5 text-base font-bold tracking-tight text-zinc-900 md:text-lg">
            <CmsText>{industry.title}</CmsText>
          </h3>
          <p className="mt-1 hidden text-sm leading-relaxed text-zinc-500 sm:line-clamp-1 sm:block">
            <CmsText>{industry.description}</CmsText>
          </p>
        </div>

        <span className="hidden shrink-0 text-xs font-semibold text-zinc-400 md:inline-block">
          <CmsText>{industry.subApplications.length}</CmsText>
          <CmsText> application</CmsText>
          <CmsText>{industry.subApplications.length === 1 ? "" : "s"}</CmsText>
        </span>

        <ChevronDown
          className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-300 ${
            isOpen ? "text-primary rotate-180" : ""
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
            <div className="border-t border-black/5 px-5 pt-5 pb-6 md:px-7 md:pb-8">
              <p className="mb-5 text-sm leading-relaxed text-zinc-500 sm:hidden">
                <CmsText>{industry.description}</CmsText>
              </p>

              <h4 className="mb-3 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                <CmsText>Sub-Applications</CmsText>
              </h4>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                {industry.subApplications.map((item) => (
                  <li key={item}>
                    <Link
                      href={`/applications/${slugify(item)}`}
                      className="group hover:text-primary inline-flex items-center gap-2.5 text-sm font-semibold text-zinc-700 transition-colors"
                    >
                      <span className="bg-primary h-1.5 w-1.5 shrink-0 rounded-full transition-transform group-hover:scale-125" />
                      <span>
                        <CmsText>{item}</CmsText>
                      </span>
                      <ArrowUpRight className="text-primary h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>

              {industry.relatedApplications &&
                industry.relatedApplications.length > 0 && (
                  <div className="mt-6">
                    <h4 className="mb-3 text-xs font-bold tracking-wider text-zinc-500 uppercase">
                      <CmsText>Related Applications</CmsText>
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
                            className="group border-primary/15 bg-primary/5 text-primary hover:border-primary/30 hover:bg-primary/10 inline-flex items-center gap-2 rounded-full border py-2 pr-4 pl-2 text-xs font-bold transition-all md:text-sm"
                          >
                            <span className="text-primary flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                              <AppIcon
                                className="h-3.5 w-3.5"
                                strokeWidth={1.75}
                              />
                            </span>
                            <CmsText>{application.title}</CmsText>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

              {industry.callout && (
                <div className="border-primary/10 bg-primary/5 mt-6 flex gap-3 rounded-2xl border p-4 md:p-5">
                  <Info
                    className="text-primary mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={2}
                  />
                  <p className="text-sm leading-relaxed text-zinc-700">
                    <span className="font-bold text-zinc-900">
                      <CmsText>{industry.callout.title}</CmsText>
                      <CmsText>: </CmsText>
                    </span>
                    <CmsText>{industry.callout.description}</CmsText>
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-4 border-t border-black/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-relaxed font-medium text-zinc-600">
                  <CmsText>{industry.cta}</CmsText>
                </p>
                <Link
                  href="/contact"
                  className="group bg-primary shadow-primary/20 hover:bg-primary-hover hover:shadow-primary/40 inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all"
                >
                  <CmsText>Get in Touch</CmsText>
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
