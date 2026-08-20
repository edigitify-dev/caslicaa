"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, Activity } from "lucide-react";

import { CurtainReveal } from "@/components/motion/curtain-reveal";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export function AboutSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} id="about" className="sticky top-16 z-0 flex h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden border-t border-black/5 bg-white py-6 lg:py-8">

      {/* Background Decor */}
      <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-primary-light/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto flex h-full min-h-0 flex-col px-6 md:px-12 lg:px-24">

        {/* Section Header */}
        <div className="flex shrink-0 flex-col lg:flex-row gap-8 lg:gap-24 items-start mb-6 lg:mb-8">
          <div className="w-full lg:w-1/2 relative z-10">
            <Reveal>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 backdrop-blur-md px-4 py-2 text-xs font-bold text-primary shadow-sm tracking-widest uppercase">
                About Casilica
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-zinc-900 leading-[1.05]">
                Engineered for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Efficiency</span>
              </h2>
            </Reveal>
          </div>

          <div className="w-full lg:w-1/2 relative z-10">
            <Reveal delay={0.2}>
              <p className="text-base lg:text-xl font-medium leading-relaxed text-zinc-600 mb-4">
                {siteConfig.about}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <Link
                href="#products"
                className="group inline-flex items-center gap-2 text-base lg:text-lg font-bold text-primary hover:text-primary-light transition-colors"
              >
                <span className="relative overflow-hidden">
                  <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Discover Our Solutions</span>
                  <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-primary-light">Discover Our Solutions</span>
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Massive Premium Image Presentation */}
        <CurtainReveal className="relative w-full min-h-0 flex-1 rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl">
          <motion.div
            style={{ y }}
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-[-15%] w-[130%] h-[130%]"
          >
            <Image
              src="/images/about-equipment.jpg"
              alt="Casilica industrial climate control equipment"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            {/* Premium gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-zinc-950/10 to-transparent" />
          </motion.div>

          {/* Floating Stat Badge over Image */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute bottom-8 left-8 md:bottom-12 md:left-12 bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-3xl shadow-2xl flex items-center gap-6"
          >
            <div className="h-14 w-14 md:h-16 md:w-16 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30 shrink-0">
              <Activity className="h-6 w-6 md:h-8 md:w-8 text-white" />
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-white">100%</div>
              <div className="text-xs md:text-sm font-semibold text-zinc-300 uppercase tracking-widest mt-1">Quality Assured</div>
            </div>
          </motion.div>
        </CurtainReveal>

      </div>
    </section>
  );
}
