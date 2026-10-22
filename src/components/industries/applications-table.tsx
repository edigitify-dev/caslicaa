"use client";




import { CmsText, CmsImage as Image, CmsLink as Link } from "@/components/cms/content";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";


import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

import { applications } from "@/config/applications";

export function ApplicationsTable() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeApp = applications[activeIndex] ?? applications[0];

  return (
    <div className="relative z-10 w-full">
      {/* Desktop & Tablet Showcase Grid */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Interactive Spotlight Image Stage (Sticky on Desktop) */}
        <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-4 shadow-xl shadow-zinc-950/5">
            {/* Main Stage Image Frame - Pure Clean Visual */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-100 bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeApp.slug}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full w-full"
                >
                  {activeApp.image && (
                    <Image
                      src={activeApp.image}
                      alt={activeApp.title}
                      fill
                      priority
                      sizes="(max-width: 1200px) 100vw, 600px"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Application Target Sectors Preview — fixed height to prevent card resize */}
            <div className="mt-4 border-t border-zinc-100 px-1 pt-4">
              <div className="mb-2 text-[10px] font-extrabold tracking-widest text-zinc-400 uppercase">
                <CmsText>Primary Field Environments</CmsText>
              </div>
              {/* Fixed height wrapper so the card never resizes between apps */}
              <div className="flex h-[56px] flex-wrap content-start gap-1.5 overflow-hidden">
                {activeApp.whereItShowsUp.slice(0, 4).map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-1 rounded-lg bg-zinc-100/90 px-2.5 py-1 text-[11px] font-semibold text-zinc-700"
                  >
                    <CheckCircle2 className="text-primary h-3 w-3 shrink-0" />
                    <span>
                      <CmsText>{sector}</CmsText>
                    </span>
                  </span>
                ))}
              </div>

              {/* CTA Link */}
              <Link
                href={`/applications/${activeApp.slug}`}
                className="group/cta hover:bg-primary mt-4 flex items-center justify-between rounded-xl bg-zinc-900 px-4 py-3 text-xs font-bold text-white transition-all"
              >
                <span>
                  <CmsText>Explore Full Technical Specification</CmsText>
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Refactored Engineering Application Rows */}
        <div className="flex flex-col gap-3 lg:col-span-7">
          {applications.map((app, index) => {
            const Icon = app.icon;
            const isActive = index === activeIndex;

            return (
              <div
                key={app.slug}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isActive
                    ? "border-primary/40 shadow-primary/5 ring-primary/20 bg-white shadow-lg ring-1"
                    : "border-zinc-200/80 bg-white/70 hover:border-zinc-300 hover:bg-white"
                }`}
              >
                {/* Active Indicator Left Accent Bar */}
                <div
                  className={`absolute top-0 bottom-0 left-0 w-1.5 transition-all duration-300 ${
                    isActive
                      ? "bg-primary"
                      : "group-hover:bg-primary/30 bg-transparent"
                  }`}
                />

                <div className="p-5 pl-6 sm:p-6 sm:pl-7">
                  {/* Top Bar: Number + Category + Link */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black transition-colors ${
                          isActive
                            ? "bg-primary text-white"
                            : "group-hover:bg-primary/10 group-hover:text-primary bg-zinc-100 text-zinc-600"
                        }`}
                      >
                        <CmsText>0</CmsText>
                        <CmsText>{index + 1}</CmsText>
                      </span>
                      <span className="text-primary text-[11px] font-bold tracking-wider uppercase">
                        <CmsText>{app.category}</CmsText>
                      </span>
                    </div>

                    <Link
                      href={`/applications/${app.slug}`}
                      className={`inline-flex items-center gap-1 text-xs font-bold transition-all ${
                        isActive
                          ? "text-primary opacity-100"
                          : "group-hover:text-primary text-zinc-400"
                      }`}
                    >
                      <span className="hidden sm:inline">
                        <CmsText>Details</CmsText>
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>

                  {/* Title & Icon Header */}
                  <div className="mt-3 flex items-center gap-3">
                    <span className="bg-primary/10 text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </span>
                    <h3
                      className={`text-base font-extrabold tracking-tight transition-colors sm:text-lg ${
                        isActive
                          ? "text-zinc-900"
                          : "text-zinc-800 group-hover:text-zinc-900"
                      }`}
                    >
                      <CmsText>{app.title}</CmsText>
                    </h3>
                  </div>

                  {/* Summary Narrative */}
                  <p className="mt-2 pl-12 text-xs leading-relaxed font-medium text-zinc-600 sm:text-sm">
                    <CmsText>{app.summary}</CmsText>
                  </p>

                  {/* Mobile Inline Image Showcase */}
                  {app.image && (
                    <div className="mt-4 block lg:hidden">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-100 bg-white">
                        <Image
                          src={app.image}
                          alt={app.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {/* Tag Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5 pl-12">
                    {app.whereItShowsUp.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-600"
                      >
                        <CmsText>{item}</CmsText>
                      </span>
                    ))}
                    {app.whereItShowsUp.length > 3 && (
                      <span className="py-0.5 text-[10px] font-bold text-zinc-400">
                        <CmsText>+</CmsText>
                        <CmsText>{app.whereItShowsUp.length - 3}</CmsText>
                        <CmsText> more</CmsText>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
