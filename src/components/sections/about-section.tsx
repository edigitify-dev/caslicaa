"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function AboutSection() {
  return (
    <section id="about" className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center border-t border-black/5 py-16 md:py-20 lg:py-24">
      {/* Fixed Background Image using clip-path to contain the fixed position */}
      <div className="absolute inset-0 z-0 [clip-path:inset(0)]">
        <div className="fixed inset-0 h-screen w-full">
          <Image
            src="/images/about-equipment.jpg"
            alt="Casilica industrial climate control equipment"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          {/* Dark Premium Overlay */}
          <div className="absolute inset-0 bg-zinc-950/85 backdrop-blur-[2px]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1800px] flex-col items-center justify-center px-6 md:px-12 lg:px-24">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <Reveal>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-zinc-900/80 backdrop-blur-md px-5 py-2.5 text-xs font-bold text-primary-light shadow-sm tracking-widest uppercase">
              About Casilica
            </div>
          </Reveal>
          
          <Reveal delay={0.1}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.2] mb-6">
              Engineered for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Efficiency</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-base lg:text-lg font-medium leading-relaxed text-zinc-300 mb-8 max-w-3xl mx-auto">
              {siteConfig.about}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <Link
              href="#products"
              className="group inline-flex items-center gap-2 text-base lg:text-lg font-bold text-white bg-primary hover:bg-primary-light transition-all duration-300 px-8 py-4 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-105"
            >
              <span>Discover Our Solutions</span>
              <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
