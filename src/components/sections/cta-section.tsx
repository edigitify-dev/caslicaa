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
    <section ref={ref} className="px-6 py-12 md:px-12 md:py-16 lg:px-24 border-t" style={{ background: "var(--crystal-100)", borderColor: "var(--crystal-200)" }}>
      <motion.div
        style={{ scale }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-primary-dark px-6 py-10 md:py-14 text-center shadow-2xl sm:px-16 border border-primary-light/10"
      >
        {/* Glows */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-primary/20 blur-[100px] mix-blend-screen" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-primary-light/10 blur-[100px] mix-blend-screen" />

        <div className="relative z-10 flex flex-col items-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.2] mb-4">
            Facing a humidity challenge? <br className="hidden md:block"/>
            <span className="text-primary-light">Let's size the perfect fix.</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base text-zinc-400 mb-8">
            Share your RH target and load requirements, our expert engineering team responds directly, typically within one working day.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
            <Link
              href="#quote"
              className="group flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-primary-hover hover:scale-105 shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)]"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="https://casilica.com/casix/public/login"
              className="group flex items-center justify-center gap-2 rounded-full bg-white/5 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/10 hover:scale-105 border border-white/10"
            >
              Try the Selection Tool
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-400">
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-primary-light">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              No obligation
            </div>
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-primary-light">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              Direct to our engineers
            </div>
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20 text-primary-light">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              Built for the long run, not the quarter
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
