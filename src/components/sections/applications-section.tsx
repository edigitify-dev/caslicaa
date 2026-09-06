"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { applications } from "@/config/applications";

const layout = [
  {
    featured: true,
    className: "md:col-span-8 md:row-span-2",
    initialAnimation: { opacity: 0, x: -40, y: 0, scale: 0.96 }, // Slide & scale from left
  },
  {
    featured: false,
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: 0, y: -40, scale: 0.96 }, // Slide & scale from top
  },
  {
    featured: false,
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: 40, y: 0, scale: 0.96 }, // Slide & scale from right
  },
  {
    featured: false,
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: -30, y: 30, scale: 0.96 }, // Slide & scale from bottom-left
  },
  {
    featured: false,
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: 0, y: 40, scale: 0.96 }, // Slide & scale from bottom
  },
  {
    featured: false,
    className: "md:col-span-4 md:row-span-1",
    initialAnimation: { opacity: 0, x: 30, y: 30, scale: 0.96 }, // Slide & scale from bottom-right
  },
] as const;

export function ApplicationsSection() {
  return (
    <section id="applications" className="relative bg-zinc-50 py-16 md:py-20 lg:py-24 overflow-hidden border-t border-black/5">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="mb-10 md:mb-14 max-w-4xl">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 tracking-tight leading-[1.2] mb-4">
              <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Applications</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base md:text-lg text-zinc-600 leading-relaxed max-w-2xl font-medium">
              Nearly every humidity failure we're called in for traces back to one of these. Explore each one below, or jump into the interactive tool to match a cause to your industry.
            </p>
          </Reveal>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-65 md:auto-rows-70 gap-4 md:gap-6">
          {applications.map((app, index) => {
            const meta = layout[index];
            const hasImage = Boolean(app.image);

            return (
              <motion.div
                key={app.slug}
                initial={meta.initialAnimation}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index, 3) * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ willChange: "transform, opacity" }}
                className={`group relative flex flex-col overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10 ${meta.className}`}
              >
                {hasImage ? (
                  /* Photo background */
                  <div className="absolute inset-0">
                    <Image
                      src={app.image!}
                      alt={app.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 66vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
                  </div>
                ) : (
                  <>
                    {/* Decorative Glow */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-primary/5 blur-3xl transition-transform duration-700 ease-out group-hover:scale-125" />
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.03]"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, #171717 1px, transparent 1px), linear-gradient(to bottom, #171717 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                        WebkitMaskImage: "radial-gradient(circle at 100% 0%, black, transparent 65%)",
                        maskImage: "radial-gradient(circle at 100% 0%, black, transparent 65%)",
                      }}
                    />
                  </>
                )}

                {/* Whole card is clickable */}
                <Link
                  href={`/applications/${app.slug}`}
                  className="absolute inset-0 z-20"
                  aria-label={`View ${app.title} details`}
                />

                {/* Arrow */}
                <div className="absolute right-6 top-6 z-10 flex h-9 w-9 shrink-0 -translate-y-2 translate-x-2 items-center justify-center rounded-full bg-primary text-white opacity-0 shadow-lg shadow-primary/20 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 md:right-8 md:top-8">
                  <ArrowUpRight className="h-4 w-4" />
                </div>

                {meta.featured ? (
                  /* Featured Content */
                  <div className="relative z-10 flex flex-1 flex-col justify-between p-7 md:p-10">
                    {/* Giant decorative icon filling the extra space */}
                    {!hasImage && (
                      <app.icon
                        aria-hidden
                        strokeWidth={1}
                        className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 text-primary/[0.06] transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-6"
                      />
                    )}

                    <div className="relative max-w-lg">
                      <div
                        className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6 ${
                          hasImage
                            ? "bg-white/10 text-white ring-1 ring-inset ring-white/20 backdrop-blur-md"
                            : "bg-gradient-to-br from-primary to-primary-light text-white shadow-primary/20"
                        }`}
                      >
                        <app.icon className="h-8 w-8" strokeWidth={1.5} />
                      </div>

                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          hasImage ? "text-primary-light" : "text-primary"
                        }`}
                      >
                        {app.category}
                      </span>
                      <h4
                        className={`mt-2 text-2xl md:text-3xl font-bold tracking-tight leading-tight ${
                          hasImage ? "text-white" : "text-zinc-900"
                        }`}
                      >
                        {app.title}
                      </h4>
                      <p
                        className={`mt-3 text-base font-medium leading-relaxed ${
                          hasImage ? "text-white/80" : "text-zinc-500"
                        }`}
                      >
                        {app.summary}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Standard Content */
                  <div className="relative z-10 flex flex-1 flex-col p-6 md:p-7">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl shadow-md transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6 ${
                        hasImage
                          ? "bg-white/10 text-white ring-1 ring-inset ring-white/20 backdrop-blur-md"
                          : "bg-gradient-to-br from-primary to-primary-light text-white shadow-primary/20"
                      }`}
                    >
                      <app.icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>

                    <span
                      className={`mt-5 text-[10px] font-bold uppercase tracking-wider ${
                        hasImage ? "text-primary-light" : "text-primary/70"
                      }`}
                    >
                      {app.category}
                    </span>
                    <h4
                      className={`mt-1.5 text-lg font-bold tracking-tight leading-snug ${
                        hasImage ? "text-white" : "text-zinc-900"
                      }`}
                    >
                      {app.title}
                    </h4>
                    <p
                      className={`mt-2 text-sm font-medium leading-relaxed ${
                        hasImage ? "text-white/80" : "text-zinc-500"
                      }`}
                    >
                      {app.summary}
                    </p>

                    {!hasImage && (
                      <div className="mt-auto pt-5 h-[2px] w-8 rounded-full bg-zinc-200 transition-all duration-500 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-primary-light" />
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <Reveal delay={0.4}>
          <div className="mt-10 md:mt-18 flex flex-col items-center justify-center gap-8 border-t border-black/10 pt-20 text-center">
             <p className="text-lg md:text-4xl font-bold text-zinc-700">
               Not seeing your specific problem?
             </p>
            <Link
              href="/contact"
              className="group relative flex items-center gap-2 rounded-full bg-white border border-primary/20 px-9 py-5 text-lg md:text-xl font-bold text-primary shadow-sm transition-all hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/30 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
               Talk to an Airgineer <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
