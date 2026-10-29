"use client";



import { CmsText, CmsImage as Image } from "@/components/cms/content";
import React, { useRef } from "react";

import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Factory } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { siteConfig } from "@/config/site";

export function FacilitySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const x2 = useTransform(scrollYProgress, [0, 1], [-300, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.3, 0.1]);

  return (
    <section
      id="facility"
      ref={containerRef}
      className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden border-t border-black/5 bg-white px-6 py-16 md:px-12 md:py-20 lg:px-24 lg:py-24"
    >
      {/* Background Parallax Typography */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden text-[9vw] leading-none font-black whitespace-nowrap text-zinc-50 select-none">
        <motion.div style={{ x: x1, opacity }} className="pl-10">
          <CmsText>MANUFACTURING EXCELLENCE</CmsText>
        </motion.div>
        <motion.div
          style={{ x: x2, opacity }}
          className="text-primary/5 pr-10 text-right"
        >
          <CmsText>WORLD CLASS FACILITIES</CmsText>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <Reveal>
          <motion.div
            className="bg-primary/10 text-primary mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl shadow-inner"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Factory className="h-6 w-6" strokeWidth={1.5} />
          </motion.div>
          <h2 className="text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
            <CmsText>State-of-the-Art </CmsText>
            <span className="text-primary">
              <CmsText>Facilities</CmsText>
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 lg:text-lg">
            <CmsText>{siteConfig.facility}</CmsText>
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
            <motion.div
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="bg-primary/5 absolute -top-10 -right-10 h-32 w-32 rounded-full transition-transform duration-500 group-hover:scale-150" />
              <div className="relative z-10">
                <p className="text-4xl font-bold tracking-tighter text-zinc-900 md:text-5xl">
                  <AnimatedCounter value={2} />
                </p>
                <p className="mt-2 text-sm font-medium tracking-widest text-zinc-500 uppercase md:text-base">
                  <CmsText>Pre-engineered Factories</CmsText>
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="bg-primary/5 absolute -bottom-10 -left-10 h-32 w-32 rounded-full transition-transform duration-500 group-hover:scale-150" />
              <div className="relative z-10 flex h-full flex-col justify-center">
                <div className="text-primary mb-2 flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span className="font-semibold tracking-wider uppercase">
                    <CmsText>Location</CmsText>
                  </span>
                </div>
                <p className="text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">
                  <CmsText>Delhi NCR</CmsText>
                </p>
                <p className="mt-1 text-sm font-medium text-zinc-500 md:text-base">
                  <CmsText>India</CmsText>
                </p>
              </div>
            </motion.div>
          </div>
        </Reveal>

        {/* Industrial Plant & Engineering Showcase Gallery */}
        <Reveal delay={0.3} className="mt-12">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-lg">
              <Image
                src="/new/factory.png"
                alt="Casilica Manufacturing Facility Plant"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-lg">
              <Image
                src="/caseStudies/glass.png"
                alt="Precision Engineering & Air Systems Assembly Floor"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
