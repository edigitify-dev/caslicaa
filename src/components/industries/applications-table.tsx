"use client";

import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { applications } from "@/config/applications";

/** Accent per row (bar, icon tile, category label). Written out in full for Tailwind. */
const accents = [
  {
    bar: "bg-emerald-500",
    tile: "bg-emerald-50 text-emerald-600",
    label: "text-emerald-600",
  },
  {
    bar: "bg-blue-500",
    tile: "bg-blue-50 text-blue-600",
    label: "text-blue-600",
  },
  {
    bar: "bg-orange-500",
    tile: "bg-orange-50 text-orange-600",
    label: "text-orange-600",
  },
  {
    bar: "bg-violet-500",
    tile: "bg-violet-50 text-violet-600",
    label: "text-violet-600",
  },
  {
    bar: "bg-rose-500",
    tile: "bg-rose-50 text-rose-600",
    label: "text-rose-600",
  },
  {
    bar: "bg-amber-500",
    tile: "bg-amber-50 text-amber-600",
    label: "text-amber-600",
  },
];

const cardShadow =
  "shadow-[0_1px_2px_rgb(24_60_45/0.04),0_12px_32px_-12px_rgb(24_60_45/0.16)] ring-1 ring-zinc-200/60";

export function ApplicationsTable() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeApp = applications[activeIndex] ?? applications[0];

  return (
    <div className="relative z-10 w-full pb-16 lg:pb-24">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: spotlight card (desktop) */}
        <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
          <div className={`rounded-[28px] bg-white p-4 ${cardShadow}`}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-zinc-900">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={activeApp.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  {activeApp.image && (
                    <Image
                      src={activeApp.image}
                      alt={activeApp.title}
                      fill
                      priority
                      sizes="(max-width: 1200px) 100vw, 600px"
                      className="object-cover"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#0b2a23] via-[#0b2a23]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="text-[11px] font-medium tracking-[0.16em] text-white/60 uppercase">
                  <CmsText>Primary Field Environments</CmsText>
                </div>
                <p className="mt-2 max-w-[16rem] text-2xl leading-tight font-semibold text-white">
                  <CmsText>
                    Engineered for real-world industrial conditions.
                  </CmsText>
                </p>
              </div>
            </div>

            {/* Fixed height so the card never resizes between applications */}
            <div className="mt-4 flex h-[84px] flex-wrap content-start gap-2 overflow-hidden px-1">
              {activeApp.whereItShowsUp.slice(0, 4).map((sector) => (
                <span
                  key={sector}
                  className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100/80 px-3.5 py-2 text-xs font-medium text-zinc-700"
                >
                  <CheckCircle2 className="text-primary h-3.5 w-3.5 shrink-0" />
                  <CmsText>{sector}</CmsText>
                </span>
              ))}
            </div>

            <div className="mx-3 mt-3 border-t border-zinc-200/80" />

            <Link
              href={`/applications/${activeApp.slug}`}
              className="group/cta mt-5 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#0b2a23] to-[#14463a] py-3.5 pr-3.5 pl-5 text-sm text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              <span>
                <span className="font-medium text-emerald-300">
                  <CmsText>Explore</CmsText>
                </span>{" "}
                <span className="font-semibold">
                  <CmsText>Full Technical Specification</CmsText>
                </span>
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-300 text-emerald-950 transition-transform group-hover/cta:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Right: numbered application rows */}
        <ul className="flex flex-col gap-4 lg:col-span-7">
          {applications.map((app, index) => {
            const Icon = app.icon;
            const accent = accents[index % accents.length];
            const isActive = index === activeIndex;
            const href = `/applications/${app.slug}`;

            return (
              <li
                key={app.slug}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white transition-shadow duration-300 sm:flex-row ${cardShadow} ${
                  isActive ? "lg:shadow-lg lg:ring-zinc-300/70" : ""
                }`}
              >
                {/* Mobile image */}
                {app.image && (
                  <div className="relative aspect-[16/8] w-full sm:hidden">
                    <Image
                      src={app.image}
                      alt={app.title}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="relative flex min-w-0 flex-1 gap-4 py-5 pr-5 pl-6 sm:py-6 sm:pr-4">
                  <span
                    aria-hidden
                    className={`absolute top-5 bottom-5 left-0 w-[3px] rounded-r-full ${accent.bar}`}
                  />
                  <span className="w-6 shrink-0 pt-0.5 text-sm font-semibold text-zinc-800 tabular-nums">
                    <CmsText>0</CmsText>
                    {index + 1}
                  </span>
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${accent.tile}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[10px] font-semibold tracking-[0.14em] uppercase ${accent.label}`}
                    >
                      <CmsText>{app.category}</CmsText>
                    </div>
                    <h3 className="mt-1 text-lg leading-snug font-semibold tracking-tight text-zinc-950">
                      <CmsText>{app.title}</CmsText>
                    </h3>
                    <p className="mt-1.5 max-w-md text-[13px] leading-relaxed text-zinc-500">
                      <CmsText>{app.summary}</CmsText>
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {app.whereItShowsUp.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="rounded-lg bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600"
                        >
                          <CmsText>{item}</CmsText>
                        </span>
                      ))}
                      {app.whereItShowsUp.length > 3 && (
                        <span className="text-[11px] font-medium text-zinc-400">
                          <CmsText>+</CmsText>
                          {app.whereItShowsUp.length - 3}
                          <CmsText> more</CmsText>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Desktop/tablet image with slanted left edge + details link */}
                <div className="relative hidden w-[34%] max-w-[300px] min-w-[190px] shrink-0 sm:block">
                  {app.image && (
                    <Image
                      src={app.image}
                      alt={app.title}
                      fill
                      sizes="300px"
                      className="object-cover transition-transform duration-700 [clip-path:polygon(0_0,100%_0,100%_100%,32%_100%)] group-hover:scale-105"
                    />
                  )}
                </div>

                <Link
                  href={href}
                  aria-label={`Details: ${app.title}`}
                  className="focus-visible:outline-primary absolute right-0 bottom-0 flex items-center gap-3 rounded-tl-2xl bg-white/90 py-2 pr-3 pl-5 text-xs font-semibold text-zinc-800 backdrop-blur transition-colors hover:text-zinc-950 focus-visible:outline-2 max-sm:top-3 max-sm:right-3 max-sm:bottom-auto max-sm:rounded-full max-sm:py-1.5 max-sm:pl-4"
                >
                  <CmsText>Details</CmsText>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-zinc-200 transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
