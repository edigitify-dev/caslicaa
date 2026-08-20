"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);

  return (
    <section ref={ref} className="bg-zinc-50 px-6 py-12 md:py-16 border-t border-black/5">
      <motion.div
        style={{ scale }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-primary-dark px-6 py-10 md:py-14 text-center shadow-2xl sm:px-16 border border-primary-light/10"
      >
        {/* Glows */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-primary/20 blur-[100px] mix-blend-screen" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-primary-light/10 blur-[100px] mix-blend-screen" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-bold text-zinc-300 backdrop-blur-md">
            Ready to upgrade?
          </div>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.2] mb-4">
            Engineered climate control for <br className="hidden md:block"/>
            <span className="text-primary-light">maximum efficiency.</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base text-zinc-400 mb-8">
            Join the industry leaders who rely on Casilica's precision dehumidification and air cooling systems.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="#contact"
              className="group flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-primary-hover hover:scale-105"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
