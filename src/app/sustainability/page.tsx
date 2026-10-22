
import { CmsText, CmsImage as Image, CmsLink as Link } from "@/components/cms/content";



import type { Metadata } from "next";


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
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Editorial Hero Section */}
      <section className="relative border-b border-zinc-200 bg-white pt-24 pb-10 md:pt-36">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          {/* Minimal Hero Title */}
          <div className="max-w-3xl">
            <Reveal>
              <h1 className="text-3xl leading-[1.1] font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
                <CmsText>Efficiency is the</CmsText>
                <br />
                <span className="text-primary">
                  <CmsText>sustainability strategy.</CmsText>
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-3 text-base font-medium text-zinc-600 sm:text-lg md:text-xl">
                <CmsText>
                  Energy-efficient engineering &amp; responsible manufacturing
                </CmsText>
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
          <div className="mt-10 grid grid-cols-2 gap-6 divide-y divide-zinc-200 rounded-2xl border-t border-b border-zinc-200 bg-zinc-50 px-6 py-8 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            <div className="py-2">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <AnimatedCounter value={sustainabilityPractices.length} />
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Design Practices</CmsText>
              </p>
            </div>

            <div className="py-2 sm:pl-6">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <AnimatedCounter value={sdgGoals.length} />
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>UN SDGs Aligned</CmsText>
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <CmsText>100</CmsText>
                <span className="text-primary">
                  <CmsText>%</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Solar-Powered Plant</CmsText>
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <CmsText>0</CmsText>
                <span className="text-primary">
                  <CmsText>%</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Hazardous Effluent Release</CmsText>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Our Approach */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Image */}
            <div className="relative flex h-full min-h-[320px] flex-col lg:col-span-6 lg:min-h-[500px]">
              <Reveal className="h-full w-full">
                <div className="relative h-full min-h-[320px] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 shadow-lg lg:min-h-[500px]">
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
            <div className="flex flex-col justify-center lg:col-span-6">
              <Reveal>
                <span className="text-primary text-xs font-bold tracking-widest uppercase">
                  <CmsText>Our Philosophy</CmsText>
                </span>
                <h2 className="mt-2 text-2xl leading-snug font-bold tracking-tight text-zinc-900 sm:text-3xl">
                  <CmsText>
                    The most sustainable machine is the one that wastes nothing.
                  </CmsText>
                </h2>
                <p className="mt-3 text-sm leading-relaxed font-medium text-zinc-600">
                  <CmsText>
                    We are a manufacturer, not a policy body. Our sustainability
                    comes from the same place our efficiency does — engineering
                    discipline. Every kilowatt-hour saved through precise sizing
                    and smart regeneration is a kilowatt-hour of emissions
                    avoided downstream.
                  </CmsText>
                </p>
                <p className="mt-3 text-sm leading-relaxed font-medium text-zinc-600">
                  <CmsText>
                    This means carbon reduction is not a separate initiative for
                    us. It is what energy-efficient engineering already
                    produces. Our solar-powered, green-certified plant backs it
                    up at the facility level.
                  </CmsText>
                </p>
              </Reveal>

              {/* SDG Tags */}
              <Reveal delay={0.15}>
                <div className="mt-8">
                  <span className="mb-3 block text-xs font-bold tracking-widest text-zinc-400 uppercase">
                    <CmsText>UN SDG Alignment</CmsText>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {sdgGoals.map((goal) => (
                      <span
                        key={goal.code}
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-bold text-zinc-700"
                      >
                        <span className="text-primary">
                          <CmsText>{goal.code}</CmsText>
                        </span>
                        <span className="text-zinc-400">
                          <CmsText>·</CmsText>
                        </span>
                        <CmsText>{goal.title}</CmsText>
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
      <section className="border-t border-b border-zinc-200 bg-white py-8">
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
      <section className="border-b border-zinc-200 bg-zinc-50 py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          {/* Section Header */}
          <div className="mb-16">
            <Reveal>
              <span className="text-primary text-xs font-bold tracking-widest uppercase">
                <CmsText>How It Shows Up</CmsText>
              </span>
              <h2 className="mt-3 max-w-2xl text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
                <CmsText>Seven ways efficiency becomes sustainability.</CmsText>
              </h2>
            </Reveal>
          </div>

          {/* Typographic Grid */}
          <div className="grid grid-cols-1 gap-px bg-zinc-200 md:grid-cols-2 lg:grid-cols-3">
            {sustainabilityPractices.map((practice, i) => {
              const isLast = i === sustainabilityPractices.length - 1;
              const totalItems = sustainabilityPractices.length;
              const cols = 3;
              const remainder = totalItems % cols;
              const spanFull = isLast && remainder === 1;
              return (
                <Reveal
                  key={practice.number}
                  className={spanFull ? "lg:col-span-3" : ""}
                >
                  <div className="group relative flex h-full flex-col gap-6 overflow-hidden bg-zinc-50 p-8 transition-colors duration-300 hover:bg-white md:p-10">
                    {/* Giant decorative number */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -top-4 -right-2 text-[9rem] leading-none font-black text-zinc-100 transition-colors duration-500 select-none group-hover:text-zinc-200"
                    >
                      <CmsText>{practice.number}</CmsText>
                    </span>

                    {/* Icon */}
                    <div className="group-hover:border-primary/30 relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 group-hover:shadow-md">
                      <practice.icon
                        className="group-hover:text-primary h-5 w-5 text-zinc-700 transition-colors duration-300"
                        strokeWidth={1.5}
                      />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 mt-auto flex flex-col gap-2">
                      <h3 className="group-hover:text-primary text-base leading-snug font-bold tracking-tight text-zinc-900 transition-colors duration-200">
                        <CmsText>{practice.title}</CmsText>
                      </h3>
                      <p
                        className={`text-sm leading-relaxed font-medium text-zinc-500 ${spanFull ? "lg:max-w-xl" : ""}`}
                      >
                        <CmsText>{practice.description}</CmsText>
                      </p>
                    </div>

                    {/* Bottom accent line */}
                    <div className="bg-primary absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full" />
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
          <div className="relative overflow-hidden rounded-3xl border border-zinc-300 bg-zinc-50 p-10 text-zinc-900 shadow-lg md:p-16">
            <div className="max-w-3xl">
              <span className="mb-3 block text-xs font-bold tracking-widest text-zinc-500 uppercase">
                <CmsText>Engineering For Tomorrow</CmsText>
              </span>
              <h2 className="text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl">
                <CmsText>
                  Want to know how our systems can reduce your facility's energy
                  footprint?
                </CmsText>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                <CmsText>
                  Our engineers will size and configure a system specifically
                  for your load, so you get maximum moisture removal with
                  minimum power draw. Efficiency is not an add-on — it is the
                  starting point.
                </CmsText>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary hover:bg-primary-hover inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:scale-105"
                >
                  <CmsText>Talk to our expert</CmsText>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-7 py-3.5 text-sm font-bold text-zinc-800 shadow-sm transition-all hover:bg-zinc-100"
                >
                  <CmsText>Explore Our Products</CmsText>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
