"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { applications } from "@/config/applications";
import { categoryIcons, industries } from "@/config/industries";

const EASE = [0.16, 1, 0.3, 1] as const;

export function ApplicationsTabsSection() {
  const [activeSlug, setActiveSlug] = useState(applications[0].slug);
  const leftRef = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const el = leftRef.current;
    if (!el) return;

    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPanelHeight(mq.matches ? el.getBoundingClientRect().height : undefined);

    const ro = new ResizeObserver(update);
    ro.observe(el);
    mq.addEventListener("change", update);
    update();

    return () => {
      ro.disconnect();
      mq.removeEventListener("change", update);
    };
  }, []);

  const active = applications.find((app) => app.slug === activeSlug) ?? applications[0];
  const relatedIndustries = industries.filter((industry) =>
    industry.relatedApplications?.includes(active.slug)
  );

  return (
    <section className="relative border-t border-black/5 bg-zinc-50 py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="mb-12 max-w-4xl md:mb-16">
          <Reveal>
            <div className="mb-4 text-xs font-black text-primary-light uppercase tracking-[0.2em]">
              ROOT-CAUSE EXPLORER
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mb-4 text-2xl font-bold leading-[1.2] tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
              Which problem,{" "}
              <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                which industries.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-2xl text-base font-medium leading-relaxed text-zinc-600 md:text-lg">
              Pick a root cause to see the industries where it shows up.
            </p>
          </Reveal>
        </div>

        {/* Index + Detail */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left: editorial index */}
          <Reveal delay={0.25} className="lg:col-span-5">
            <div ref={leftRef} className="border-t border-black/10">
              {applications.map((app, index) => {
                const isActive = app.slug === activeSlug;
                return (
                  <button
                    key={app.slug}
                    type="button"
                    onClick={() => setActiveSlug(app.slug)}
                    className="group relative flex w-full items-center gap-5 border-b border-black/10 py-5 text-left transition-colors md:py-6"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-application-index"
                        className="absolute inset-y-0 -left-6 w-[3px] rounded-full bg-gradient-to-b from-primary to-primary-light md:-left-8"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}

                    <span
                      className={`shrink-0 text-sm font-bold tabular-nums transition-colors ${
                        isActive ? "text-primary" : "text-zinc-300 group-hover:text-zinc-400"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`flex-1 text-lg font-bold tracking-tight transition-colors md:text-xl ${
                        isActive ? "text-zinc-900" : "text-zinc-400 group-hover:text-zinc-600"
                      }`}
                    >
                      {app.title}
                    </span>

                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-primary opacity-100"
                          : "-translate-x-1 text-zinc-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: detail panel, height-locked to the index list */}
          <Reveal delay={0.35} className="relative lg:col-span-7">
            <div
              className="overflow-y-auto rounded-[2rem] border border-black/5 bg-white shadow-xl shadow-zinc-900/[0.03] lg:sticky lg:top-32"
              style={panelHeight ? { height: panelHeight } : undefined}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex h-full min-h-[420px] flex-col p-7 md:p-10"
                >
                  <span className="mb-4 shrink-0 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Shows up in
                  </span>
                  <div className="grid flex-1 auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2">
                    {relatedIndustries.map((industry, index) => {
                      const CategoryIcon = categoryIcons[industry.category];
                      const isLastOdd =
                        relatedIndustries.length % 2 === 1 && index === relatedIndustries.length - 1;
                      return (
                        <div
                          key={industry.slug}
                          className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-black/5 px-5 transition-colors duration-300 hover:border-primary/20 hover:bg-primary/[0.03] ${
                            isLastOdd ? "sm:col-span-2" : ""
                          }`}
                        >
                          {CategoryIcon && (
                            <CategoryIcon
                              aria-hidden
                              strokeWidth={1}
                              className="pointer-events-none absolute -right-3 top-1/2 h-20 w-20 -translate-y-1/2 text-primary/[0.05] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:text-primary/[0.08]"
                            />
                          )}

                          <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary/70 transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                            {CategoryIcon && <CategoryIcon className="h-5 w-5" strokeWidth={1.75} />}
                          </div>

                          <div className="relative z-10 min-w-0">
                            <div className="truncate text-base font-bold text-zinc-900">
                              {industry.title}
                            </div>
                            <div className="truncate text-xs font-medium uppercase tracking-wider text-zinc-400">
                              {industry.category}
                            </div>
                          </div>
                        </div>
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
