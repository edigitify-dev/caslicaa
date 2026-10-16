"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-[550px] flex-col justify-center overflow-hidden border-t border-zinc-200/80 py-20 md:py-28"
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0 [clip-path:inset(0)]">
        <div className="fixed inset-0 h-screen w-full">
          <Image
            src="/product/hero.png"
            alt="Casilica industrial climate control manufacturing facility"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
          {/* Lighter Center Dark Radial Overlay Scrim for Text Legibility */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_50%_50%,_rgba(9,9,11,0.45)_0%,_rgba(9,9,11,0.22)_55%,_rgba(9,9,11,0.05)_100%)]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1800px] flex-col items-center justify-center px-5 sm:px-6 md:px-12 lg:px-24">
        {/* Direct Text Layer with Soft Lighter Central Overlay */}
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Reveal delay={0.1}>
            <h2 className="mb-5 text-3xl leading-[1.15] font-black tracking-tight text-white [text-shadow:_0_2px_16px_rgba(0,0,0,0.85)] sm:text-4xl lg:text-5xl">
              Engineered for Efficiency, Built for Climate Reliability
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mb-8 max-w-3xl text-base leading-relaxed font-bold text-zinc-100 [text-shadow:_0_2px_12px_rgba(0,0,0,0.85)] sm:text-lg">
              {siteConfig.about}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <Link
              href="/about"
              className="group bg-primary hover:bg-primary-hover inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-bold text-white shadow-xl transition-all duration-300 hover:scale-[1.02] sm:text-base"
            >
              <span>Explore Our Engineering Heritage</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
