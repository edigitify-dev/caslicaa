"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

import { applications } from "@/config/applications";

export function ApplicationsTable() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeApp = applications[activeIndex] ?? applications[0];

  return (
    <div className="relative z-10 w-full">
      {/* Desktop & Tablet Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Interactive Spotlight Image Stage (Sticky on Desktop) */}
        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-4 shadow-xl shadow-zinc-950/5">
            {/* Main Stage Image Frame - Pure Clean Visual */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white border border-zinc-100">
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
            <div className="mt-4 pt-4 border-t border-zinc-100 px-1">
              <div className="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-zinc-400">
                Primary Field Environments
              </div>
              {/* Fixed height wrapper so the card never resizes between apps */}
              <div className="h-[56px] flex flex-wrap content-start gap-1.5 overflow-hidden">
                {activeApp.whereItShowsUp.slice(0, 4).map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-1 rounded-lg bg-zinc-100/90 px-2.5 py-1 text-[11px] font-semibold text-zinc-700"
                  >
                    <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                    <span>{sector}</span>
                  </span>
                ))}
              </div>

              {/* CTA Link */}
              <Link
                href={`/applications/${activeApp.slug}`}
                className="group/cta mt-4 flex items-center justify-between rounded-xl bg-zinc-900 px-4 py-3 text-xs font-bold text-white transition-all hover:bg-primary"
              >
                <span>Explore Full Technical Specification</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Refactored Engineering Application Rows */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {applications.map((app, index) => {
            const Icon = app.icon;
            const isActive = index === activeIndex;

            return (
              <div
                key={app.slug}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "border-primary/40 bg-white shadow-lg shadow-primary/5 ring-1 ring-primary/20"
                    : "border-zinc-200/80 bg-white/70 hover:border-zinc-300 hover:bg-white"
                }`}
              >
                {/* Active Indicator Left Accent Bar */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300 ${
                    isActive ? "bg-primary" : "bg-transparent group-hover:bg-primary/30"
                  }`}
                />

                <div className="p-5 sm:p-6 pl-6 sm:pl-7">
                  {/* Top Bar: Number + Category + Link */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black transition-colors ${
                          isActive
                            ? "bg-primary text-white"
                            : "bg-zinc-100 text-zinc-600 group-hover:bg-primary/10 group-hover:text-primary"
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                        {app.category}
                      </span>
                    </div>

                    <Link
                      href={`/applications/${app.slug}`}
                      className={`inline-flex items-center gap-1 text-xs font-bold transition-all ${
                        isActive ? "text-primary opacity-100" : "text-zinc-400 group-hover:text-primary"
                      }`}
                    >
                      <span className="hidden sm:inline">Details</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>

                  {/* Title & Icon Header */}
                  <div className="mt-3 flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </span>
                    <h3
                      className={`text-base sm:text-lg font-extrabold tracking-tight transition-colors ${
                        isActive ? "text-zinc-900" : "text-zinc-800 group-hover:text-zinc-900"
                      }`}
                    >
                      {app.title}
                    </h3>
                  </div>

                  {/* Summary Narrative */}
                  <p className="mt-2 text-xs sm:text-sm font-medium text-zinc-600 leading-relaxed pl-12">
                    {app.summary}
                  </p>

                  {/* Mobile Inline Image Showcase */}
                  {app.image && (
                    <div className="mt-4 block lg:hidden">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-white border border-zinc-100">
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
                  <div className="mt-4 pl-12 flex flex-wrap gap-1.5">
                    {app.whereItShowsUp.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-600"
                      >
                        {item}
                      </span>
                    ))}
                    {app.whereItShowsUp.length > 3 && (
                      <span className="text-[10px] font-bold text-zinc-400 py-0.5">
                        +{app.whereItShowsUp.length - 3} more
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
