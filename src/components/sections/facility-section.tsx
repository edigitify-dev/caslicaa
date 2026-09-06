"use client";

import React, { useRef } from "react";
import Image from "next/image";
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
      className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden bg-white px-6 py-16 md:px-12 md:py-20 lg:px-24 lg:py-24 border-t border-black/5"
    >
      {/* Background Parallax Typography */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden whitespace-nowrap text-[9vw] font-black leading-none text-zinc-50 select-none">
        <motion.div style={{ x: x1, opacity }} className="pl-10">
          MANUFACTURING EXCELLENCE
        </motion.div>
        <motion.div style={{ x: x2, opacity }} className="text-right pr-10 text-primary/5">
          WORLD CLASS FACILITIES
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <Reveal>
          <motion.div
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Factory className="h-6 w-6" strokeWidth={1.5} />
          </motion.div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900 leading-[1.2]">
            State-of-the-Art <span className="text-primary">Facilities</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base lg:text-lg text-zinc-600 leading-relaxed">
            {siteConfig.facility}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
            <motion.div
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative z-10">
                <p className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900">
                  <AnimatedCounter value={2} />
                </p>
                <p className="mt-2 text-sm md:text-base font-medium text-zinc-500 uppercase tracking-widest">
                  Pre-engineered Factories
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative z-10 flex h-full flex-col justify-center">
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <MapPin className="h-5 w-5" />
                  <span className="font-semibold tracking-wider uppercase">Location</span>
                </div>
                <p className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900">
                  Delhi NCR
                </p>
                <p className="mt-1 text-sm md:text-base font-medium text-zinc-500">
                  India
                </p>
              </div>
            </motion.div>
          </div>
        </Reveal>

        {/* Industrial Plant & Engineering Showcase Gallery */}
        <Reveal delay={0.3} className="mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-lg bg-zinc-950">
              <Image
                src="/new/factory.png"
                alt="Casilica Manufacturing Facility Plant"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200 shadow-lg bg-zinc-950">
              <Image
                src="/new/ChatGPT Image Sep 5, 2026 at 04_32_49 PM.png"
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
