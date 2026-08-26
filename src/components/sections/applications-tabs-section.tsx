"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { applications } from "@/config/applications";
import { industries } from "@/config/industries";

export function ApplicationsTabsSection() {
  const [activeSlug, setActiveSlug] = useState(applications[0].slug);
  const tabsRef = useRef<HTMLDivElement>(null);

  const active = applications.find((app) => app.slug === activeSlug) ?? applications[0];
  const relatedIndustries = industries.filter((industry) =>
    industry.relatedApplications?.includes(active.slug)
  );

  // Every tab renders this many slots (padded with invisible placeholders)
  // so the grid — and the section height — never changes on tab switch.
  const maxSlots = Math.max(
    ...applications.map(
      (app) => industries.filter((industry) => industry.relatedApplications?.includes(app.slug)).length
    )
  );
  const slots = Array.from({ length: maxSlots }, (_, index) => relatedIndustries[index] ?? null);

  const scrollTabs = (direction: 1 | -1) => {
    tabsRef.current?.scrollBy({ left: direction * 220, behavior: "smooth" });
  };

  return (
    <section className="relative border-t border-black/5 bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="mb-10 max-w-4xl md:mb-14">
          <Reveal>
            <h2 className="mb-4 text-2xl font-bold leading-[1.2] tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
              Which problem,{" "}
              <br className="hidden md:block" />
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

        {/* Tabs */}
        <Reveal delay={0.1}>
          <div className="flex items-center gap-3 md:gap-5">
            <button
              type="button"
              onClick={() => scrollTabs(-1)}
              aria-label="Scroll tabs left"
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-zinc-400 transition-colors hover:border-primary/30 hover:text-primary sm:flex"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div ref={tabsRef} className="scrollbar-hide flex flex-1 gap-8 overflow-x-auto md:gap-10">
              {applications.map((app) => {
                const isActive = app.slug === activeSlug;
                return (
                  <button
                    key={app.slug}
                    type="button"
                    onClick={() => setActiveSlug(app.slug)}
                    className={`relative shrink-0 whitespace-nowrap pb-4 text-left text-sm font-bold tracking-tight transition-colors md:text-base ${
                      isActive ? "text-primary" : "text-zinc-400 hover:text-zinc-700"
                    }`}
                  >
                    {app.title}
                    {isActive && (
                      <motion.span
                        layoutId="active-application-tab"
                        className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollTabs(1)}
              aria-label="Scroll tabs right"
              className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-zinc-400 transition-colors hover:border-primary/30 hover:text-primary sm:flex"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="h-px w-full bg-black/10" />
        </Reveal>

        {/* Active application content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="pt-10 md:pt-14"
          >
            <ol className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {slots.map((industry, index) =>
                industry ? (
                  <li key={industry.slug} className="flex items-baseline gap-3">
                    <span className="shrink-0 text-lg font-bold tabular-nums text-primary/25 md:text-xl">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate text-sm font-bold text-zinc-900 md:text-base">
                      {industry.title}
                    </span>
                  </li>
                ) : (
                  <li key={`placeholder-${index}`} aria-hidden className="invisible flex items-baseline gap-3">
                    <span className="text-lg font-bold md:text-xl">00</span>
                    <span className="text-sm font-bold md:text-base">Placeholder</span>
                  </li>
                )
              )}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
