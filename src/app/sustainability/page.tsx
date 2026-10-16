import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { sdgGoals, sustainabilityPractices } from "@/config/sustainability";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Sustainability | ${siteConfig.name}`,
  description:
    "Efficiency is the sustainability strategy: how Casilica designs for the least energy per kilogram of moisture removed.",
};

export default function SustainabilityPage() {
  return (
    <div className="bg-white text-zinc-900 min-h-screen">

      {/* Editorial Hero Section */}
      <section className="relative bg-white pt-24 md:pt-36 pb-10 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">

          {/* Minimal Hero Title */}
          <div className="max-w-3xl">
            <Reveal>
              <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
                Efficiency is the<br />
                <span className="text-primary">sustainability strategy.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-3 text-base font-medium text-zinc-600 sm:text-lg md:text-xl">
                Energy-efficient engineering &amp; responsible manufacturing
              </p>
            </Reveal>
          </div>

          {/* Banner Image */}
          <Reveal delay={0.2} className="mt-8">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-xl sm:aspect-[23/8] md:rounded-3xl">
              <Image
                src="/banner/banner1.png"
                alt="Casilica Sustainability — Corporate Banner"
                fill
                priority
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1800px"
              />
            </div>
          </Reveal>

          {/* Metrics Bar */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 border-t border-b border-zinc-200 py-8 bg-zinc-50 rounded-2xl px-6">
            <div className="py-2">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <AnimatedCounter value={sustainabilityPractices.length} />
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Design Practices
              </p>
            </div>

            <div className="py-2 sm:pl-6">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <AnimatedCounter value={sdgGoals.length} />
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                UN SDGs Aligned
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                100<span className="text-primary">%</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Solar-Powered Plant
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                0<span className="text-primary">%</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Hazardous Effluent Release
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Our Approach */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">

            {/* Left: Image */}
            <div className="relative flex h-full min-h-[320px] flex-col lg:col-span-6 lg:min-h-[500px]">
              <Reveal className="h-full w-full">
                <div className="relative h-full w-full min-h-[320px] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 shadow-lg lg:min-h-[500px]">
                  <Image
                    src="/product/IMG_1356.JPG"
                    alt="Casilica Solar-Powered Manufacturing Plant"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right: Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Our Philosophy
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 leading-snug">
                  The most sustainable machine is the one that wastes nothing.
                </h2>
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed font-medium">
                  We are a manufacturer, not a policy body. Our sustainability comes from the same place our efficiency does — engineering discipline. Every kilowatt-hour saved through precise sizing and smart regeneration is a kilowatt-hour of emissions avoided downstream.
                </p>
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed font-medium">
                  This means carbon reduction is not a separate initiative for us. It is what energy-efficient engineering already produces. Our solar-powered, green-certified plant backs it up at the facility level.
                </p>
              </Reveal>

              {/* SDG Tags */}
              <Reveal delay={0.15}>
                <div className="mt-8">
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 block mb-3">
                    UN SDG Alignment
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {sdgGoals.map((goal) => (
                      <span
                        key={goal.code}
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-bold text-zinc-700"
                      >
                        <span className="text-primary">{goal.code}</span>
                        <span className="text-zinc-400">·</span>
                        {goal.title}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Second Banner */}
      <section className="bg-white py-8 border-t border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-md sm:aspect-[2/1] md:rounded-3xl">
            <Image
              src="/banner/bann2.png"
              alt="Casilica Corporate Outdoor Banner"
              fill
              className="object-contain"
              sizes="(max-width: 1200px) 100vw, 1800px"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Design Practices — Magazine Typographic Grid */}
      <section className="bg-zinc-50 py-16 md:py-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">

          {/* Section Header */}
          <div className="mb-16">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                How It Shows Up
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 leading-tight max-w-2xl">
                Seven ways efficiency becomes sustainability.
              </h2>
            </Reveal>
          </div>

          {/* Typographic Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200">
            {sustainabilityPractices.map((practice, i) => {
              const isLast = i === sustainabilityPractices.length - 1;
              const totalItems = sustainabilityPractices.length;
              const cols = 3;
              const remainder = totalItems % cols;
              const spanFull = isLast && remainder === 1;
              return (
              <Reveal key={practice.number} className={spanFull ? "lg:col-span-3" : ""}>
                <div className="group relative bg-zinc-50 hover:bg-white transition-colors duration-300 p-8 md:p-10 flex flex-col gap-6 h-full overflow-hidden">

                  {/* Giant decorative number */}
                  <span
                    aria-hidden
                    className="absolute -top-4 -right-2 text-[9rem] font-black text-zinc-100 leading-none select-none group-hover:text-zinc-200 transition-colors duration-500 pointer-events-none"
                  >
                    {practice.number}
                  </span>

                  {/* Icon */}
                  <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-zinc-200 shadow-sm group-hover:border-primary/30 group-hover:shadow-md transition-all duration-300">
                    <practice.icon className="h-5 w-5 text-zinc-700 group-hover:text-primary transition-colors duration-300" strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex flex-col gap-2 mt-auto">
                    <h3 className="text-base font-bold tracking-tight text-zinc-900 leading-snug group-hover:text-primary transition-colors duration-200">
                      {practice.title}
                    </h3>
                    <p className={`text-sm leading-relaxed text-zinc-500 font-medium ${spanFull ? "lg:max-w-xl" : ""}`}>
                      {practice.description}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-500" />
                </div>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="relative overflow-hidden rounded-3xl bg-zinc-50 border border-zinc-300 text-zinc-900 p-10 md:p-16 shadow-lg">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3 block">
                Engineering For Tomorrow
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
                Want to know how our systems can reduce your facility's energy footprint?
              </h2>
              <p className="mt-4 text-base text-zinc-600 leading-relaxed">
                Our engineers will size and configure a system specifically for your load, so you get maximum moisture removal with minimum power draw. Efficiency is not an add-on — it is the starting point.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-primary-hover hover:scale-105"
                >
                  Talk to an Engineer
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-7 py-3.5 text-sm font-bold text-zinc-800 shadow-sm transition-all hover:bg-zinc-100"
                >
                  Explore Our Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
