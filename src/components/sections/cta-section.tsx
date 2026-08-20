"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export function CtaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.5, 1]);

  return (
    <section ref={ref} className="bg-white px-6 py-32 border-t border-black/5 pb-40">
      <motion.div 
        style={{ scale, opacity }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[3rem] bg-zinc-900 px-6 py-24 text-center shadow-2xl sm:px-16"
      >
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-8 flex h-2 w-24 rounded-full bg-primary"
          />
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Looking for Engineered <br/><span className="text-primary">Climate Control?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-zinc-400">
            Explore what Casilica&apos;s dehumidification, air cooling, and
            air-conditioning systems can do for your facility.
          </p>
          
          <motion.div 
            className="mt-12 inline-block"
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="#products"
              className={buttonVariants({ variant: "primary", size: "lg", className: "rounded-full px-8 py-6 text-lg font-semibold shadow-lg shadow-primary/20 flex items-center gap-2 group" })}
            >
              Explore Products
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>
        
        {/* Abstract shapes inside CTA */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
      </motion.div>
    </section>
  );
}
