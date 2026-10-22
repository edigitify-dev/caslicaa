"use client";




import { CmsText, CmsImage as Image, CmsLink as Link } from "@/components/cms/content";
import React from "react";
import { motion } from "framer-motion";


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
    <section
      id="applications"
      className="relative overflow-hidden border-t py-16 md:py-20 lg:py-24"
      style={{
        background: "var(--crystal-50)",
        borderColor: "var(--crystal-200)",
      }}
    >
      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="mb-10 max-w-4xl md:mb-14">
          <Reveal>
            <div className="text-primary mb-3 text-xs font-bold tracking-[0.2em] uppercase">
              <CmsText>Applications</CmsText>
            </div>
            <h2 className="mb-4 text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
              <CmsText>The root-cause problems we design for.</CmsText>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-2xl text-base leading-relaxed font-medium text-zinc-600 md:text-lg">
              <CmsText>
                Nearly every humidity failure we&apos;re called in for traces
                back to one of these. Explore each one below, or jump into the
                interactive tool to match a cause to your industry.
              </CmsText>
            </p>
          </Reveal>
        </div>

        {/* Bento Grid */}
        <div className="grid auto-rows-65 grid-cols-1 gap-4 md:auto-rows-70 md:grid-cols-12 md:gap-6">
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
                style={{
                  willChange: "transform, opacity",
                  background:
                    "linear-gradient(145deg, #ffffff 60%, var(--crystal-50) 100%)",
                  borderColor: "var(--crystal-200)",
                }}
                className={`group hover:border-primary/20 hover:shadow-primary/10 relative flex flex-col overflow-hidden rounded-[2rem] border shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${meta.className}`}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  </div>
                ) : (
                  <>
                    {/* Decorative Glow */}
                    <div className="bg-primary/5 pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full blur-3xl transition-transform duration-700 ease-out group-hover:scale-125" />
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.03]"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, #171717 1px, transparent 1px), linear-gradient(to bottom, #171717 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                        WebkitMaskImage:
                          "radial-gradient(circle at 100% 0%, black, transparent 65%)",
                        maskImage:
                          "radial-gradient(circle at 100% 0%, black, transparent 65%)",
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
                <div className="bg-primary shadow-primary/20 absolute top-6 right-6 z-10 flex h-9 w-9 shrink-0 translate-x-2 -translate-y-2 items-center justify-center rounded-full text-white opacity-0 shadow-lg transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 md:top-8 md:right-8">
                  <ArrowUpRight className="h-4 w-4" />
                </div>

                {meta.featured ? (
                  /* Featured Content — text pinned to bottom */
                  <div className="relative z-10 flex flex-1 flex-col justify-end p-7 md:p-10">
                    {/* Giant decorative icon filling the extra space */}
                    {!hasImage && (
                      <app.icon
                        aria-hidden
                        strokeWidth={1}
                        className="text-primary/[0.06] pointer-events-none absolute -right-10 -bottom-10 h-64 w-64 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-6"
                      />
                    )}

                    <div className="relative max-w-lg">
                      <h4
                        className={`text-3xl leading-tight font-bold tracking-tight md:text-4xl ${
                          hasImage ? "text-white" : "text-zinc-900"
                        }`}
                      >
                        <CmsText>{app.title}</CmsText>
                      </h4>
                    </div>
                  </div>
                ) : (
                  /* Standard Content — text pinned to bottom */
                  <div className="relative z-10 flex flex-1 flex-col justify-end p-6 md:p-7">
                    <h4
                      className={`text-xl leading-snug font-bold tracking-tight ${
                        hasImage ? "text-white" : "text-zinc-900"
                      }`}
                    >
                      <CmsText>{app.title}</CmsText>
                    </h4>

                    {!hasImage && (
                      <div className="group-hover:from-primary group-hover:to-primary-light mt-4 h-[2px] w-8 rounded-full bg-zinc-200 transition-all duration-500 group-hover:w-full group-hover:bg-gradient-to-r" />
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <Reveal delay={0.4}>
          <div
            className="mt-10 flex flex-col items-center justify-center gap-8 border-t pt-20 text-center md:mt-18"
            style={{ borderColor: "var(--crystal-300)" }}
          >
            <p className="text-lg font-bold text-zinc-700 md:text-4xl">
              <CmsText>Not seeing your specific problem?</CmsText>
            </p>
            <Link
              href="/contact"
              className="group border-primary/20 text-primary hover:bg-primary hover:shadow-primary/30 relative flex items-center gap-2 overflow-hidden rounded-full border bg-white px-9 py-5 text-lg font-bold shadow-sm transition-all hover:text-white hover:shadow-lg md:text-xl"
            >
              <span className="relative z-10 flex items-center gap-3">
                <CmsText>Talk to our expert</CmsText>
                <CmsText> </CmsText>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
