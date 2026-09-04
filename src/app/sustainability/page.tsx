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
      <section className="relative bg-white pt-28 md:pt-36 pb-10 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">

          {/* Minimal Hero Title */}
          <div className="max-w-3xl">
            <Reveal>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 leading-[1.1]">
                Efficiency is the<br />
                <span className="text-primary">sustainability strategy.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-3 text-lg md:text-xl font-medium text-zinc-600">
                Energy-efficient engineering &amp; responsible manufacturing
              </p>
            </Reveal>
          </div>

          {/* Banner Image */}
          <Reveal delay={0.2} className="mt-8">
            <div className="relative w-full aspect-[23/8] overflow-hidden rounded-2xl md:rounded-3xl border border-zinc-200 bg-zinc-50 shadow-xl">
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
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">

            {/* Left: Image */}
            <div className="lg:col-span-6 relative flex flex-col h-full min-h-[420px] lg:min-h-[500px]">
              <Reveal className="h-full w-full">
                <div className="relative h-full w-full min-h-[420px] lg:min-h-[500px] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 shadow-lg">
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
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="relative w-full aspect-[2/1] overflow-hidden rounded-2xl md:rounded-3xl border border-zinc-200 bg-zinc-50 shadow-md">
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

      {/* Section 2: Design Practices — Editorial Row List */}
      <section className="bg-white py-16 md:py-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b-2 border-zinc-900">
            <div className="max-w-2xl">
              <Reveal>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  How It Shows Up
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
                  Seven ways sustainability is built into how we engineer.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="text-sm md:text-base text-zinc-600 max-w-lg leading-relaxed font-medium">
                From rotor regeneration efficiency and system right-sizing to solar-powered manufacturing and rainwater harvesting — sustainability is baked in at every layer.
              </p>
            </Reveal>
          </div>

          {/* Editorial Row List */}
          <div className="divide-y divide-zinc-200 border-b border-zinc-200">
            {sustainabilityPractices.map((practice) => (
              <div
                key={practice.number}
                className="group relative flex flex-col lg:flex-row lg:items-center justify-between gap-6 py-8 px-4 sm:px-6 transition-all duration-300 hover:bg-zinc-50/80 border-l-4 border-transparent hover:border-zinc-900"
              >
                {/* Index & Icon */}
                <div className="flex items-center gap-4 lg:w-1/4 shrink-0">
                  <span className="text-2xl font-black font-mono text-zinc-300 group-hover:text-zinc-900 transition-colors">
                    {practice.number}
                  </span>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-500 group-hover:bg-zinc-900 group-hover:text-white transition-all duration-300">
                    <practice.icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </div>
                </div>

                {/* Title & Description */}
                <div className="lg:w-3/4">
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-zinc-900 group-hover:text-primary transition-colors">
                    {practice.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 font-medium">
                    {practice.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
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
