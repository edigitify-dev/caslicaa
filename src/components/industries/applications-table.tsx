"use client";

import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { applications } from "@/config/applications";

const cardShadow =
  "shadow-[0_1px_2px_rgb(24_60_45/0.04),0_12px_32px_-12px_rgb(24_60_45/0.16)] ring-1 ring-zinc-200/60";

export function ApplicationsTable() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeApp = applications[activeIndex] ?? applications[0];

  return (
    <div className="relative z-10 w-full pb-16 lg:pb-24">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: spotlight card (desktop) */}
        <div className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
          <div className={`rounded-[28px] bg-white p-4 ${cardShadow}`}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-900">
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
                      sizes="(min-width: 1800px) 500px, 30vw"
                      className="object-cover"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#0b2a23] via-[#0b2a23]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="max-w-[16rem] text-xl leading-tight font-semibold text-white">
                  <CmsText>
                    Engineered for real-world industrial conditions.
                  </CmsText>
                </p>
              </div>
            </div>

            <div className="mt-4 flex min-h-[84px] flex-wrap content-start gap-2 px-1">
              {activeApp.whereItShowsUp.slice(0, 4).map((sector) => (
                <span
                  key={sector}
                  className="inline-flex items-center rounded-full bg-zinc-100/80 px-3 py-2 text-xs font-medium text-zinc-700"
                >
                  <CmsText>{sector}</CmsText>
                </span>
              ))}
            </div>

            <div className="mx-3 mt-3 border-t border-zinc-200/80" />

            <Link
              href={`/applications/${activeApp.slug}`}
              className="group/cta mt-5 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#0b2a23] to-[#14463a] py-3.5 pr-3.5 pl-5 text-sm text-white transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              <span>
                <span className="font-medium text-emerald-300">
                  <CmsText>Explore</CmsText>
                </span>{" "}
                <span className="font-semibold">
                  <CmsText>Full Technical Specification</CmsText>
                </span>
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-300 text-emerald-950 transition-transform group-hover/cta:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Right: numbered application rows */}
        <ul className="flex min-w-0 flex-col gap-4 lg:col-span-8">
          {applications.map((app, index) => {
            const isActive = index === activeIndex;
            const href = `/applications/${app.slug}`;

            return (
              <li
                key={app.slug}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`group rounded-3xl bg-white p-5 transition-shadow duration-300 sm:p-6 ${cardShadow} ${
                  isActive ? "lg:shadow-lg lg:ring-zinc-300/70" : ""
                }`}
              >
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <span className="w-5 shrink-0 pt-0.5 text-sm font-medium text-zinc-400 tabular-nums">
                    <CmsText>0</CmsText>
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg leading-snug font-semibold tracking-tight text-zinc-950">
                      <CmsText>{app.title}</CmsText>
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-500">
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

                    <Link
                      href={href}
                      aria-label={`Details: ${app.title}`}
                      className="focus-visible:outline-primary mt-4 inline-flex items-center gap-2 rounded-sm py-1 text-xs font-semibold text-emerald-800 transition-colors hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      <CmsText>Details</CmsText>
                      <ArrowRight
                        aria-hidden
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
