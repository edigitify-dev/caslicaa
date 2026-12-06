import { StaticPageSeo } from "@/components/seo/static-page-seo";
import { createPageMetadata } from "@/lib/seo";
import { seoPages } from "@/config/seo-pages";
import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";

import type { Metadata } from "next";

import { ArrowRight, Leaf } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { sdgGoals, sustainabilityPractices } from "@/config/sustainability";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = createPageMetadata(
  seoPages.find((page) => page.path === "/sustainability")!,
);

type Practice = (typeof sustainabilityPractices)[number] & { image?: string };

/**
 * One practice card with a faded image on one side and text on the other.
 * - `side` decides which edge the connector dot sits on (desktop only)
 * - `imageSide` decides which side the image sits on
 */
function PracticeCard({
  practice,
  side,
  imageSide = "left",
}: {
  practice: Practice;
  side?: "left" | "right";
  imageSide?: "left" | "right";
}) {
  const Icon = practice.icon;
  const imageLeft = imageSide === "left";

  return (
    <div className="group relative h-full min-h-[140px] rounded-3xl border border-zinc-100 bg-white shadow-[0_12px_40px_-14px_rgba(20,70,45,0.22)] transition-shadow duration-300 hover:shadow-[0_16px_48px_-12px_rgba(20,70,45,0.3)] lg:h-[150px] lg:rounded-[2.5rem]">
      {/* Image layer (clipped to the card shape) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <div
          className={`absolute inset-y-0 w-[48%] ${
            imageLeft ? "left-0" : "right-0"
          }`}
        >
          {practice.image ? (
            <Image
              src={practice.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 40vw, 240px"
            />
          ) : (
            <div className="from-primary/10 flex h-full w-full items-center justify-center bg-gradient-to-br to-emerald-50">
              <Icon
                className="text-primary h-10 w-10 opacity-70"
                strokeWidth={1.25}
              />
            </div>
          )}
          {/* Fade into the white card */}
          <div
            className={`absolute inset-0 ${
              imageLeft
                ? "bg-gradient-to-r from-transparent via-white/60 to-white"
                : "bg-gradient-to-l from-transparent via-white/60 to-white"
            }`}
          />
        </div>
      </div>

      {/* Copy */}
      <div
        className={`relative flex h-full min-w-0 flex-col justify-center py-5 ${
          imageLeft ? "pr-5 pl-[42%] sm:pr-6" : "pr-[42%] pl-5 sm:pl-6"
        }`}
      >
        <h3 className="text-[15px] leading-snug font-semibold tracking-tight text-zinc-900 sm:text-base">
          <CmsText>{practice.title}</CmsText>
        </h3>
        <p className="mt-1 text-[13px] leading-relaxed text-zinc-500 sm:text-sm lg:line-clamp-3">
          <CmsText>{practice.description}</CmsText>
        </p>
      </div>

      {/* Connector dot (desktop only) */}
      {side && (
        <span
          aria-hidden
          className={`bg-primary pointer-events-none absolute top-1/2 hidden h-2 w-2 -translate-y-1/2 rounded-full lg:block ${
            side === "left" ? "-right-1" : "-left-1"
          }`}
        />
      )}
    </div>
  );
}

export default function SustainabilityPage() {
  // Layout order: 0–2 → left column, 3–5 → right column, 6 → bottom centre
  const leftPractices = sustainabilityPractices.slice(0, 3);
  const rightPractices = sustainabilityPractices.slice(3, 6);
  const bottomPractice = sustainabilityPractices[6];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <StaticPageSeo path="/sustainability" />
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
                    src="/product/IMG_1356.png"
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

              {/* SDG alignment — editorial list */}
              <Reveal delay={0.15}>
                <section
                  aria-labelledby="sdg-alignment-heading"
                  className="mt-8"
                >
                  <h3
                    id="sdg-alignment-heading"
                    className="text-[11px] font-semibold tracking-[0.16em] text-zinc-500 uppercase"
                  >
                    <CmsText>UN SDG Alignment</CmsText>
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {sdgGoals.map((goal) => (
                      <li
                        key={goal.code}
                        className="border-t border-[#dce4dc] py-5"
                      >
                        <p className="text-primary text-xl leading-none font-medium tracking-tight sm:text-2xl">
                          <CmsText>{goal.code}</CmsText>
                        </p>
                        <p className="mt-2.5 max-w-60 text-sm leading-6 text-zinc-600">
                          <CmsText>{goal.title}</CmsText>
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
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

      {/* Section 2: Seven ways — radial infographic */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-white via-emerald-50/40 to-white py-16 md:py-24">
        {/* Soft blurred leaf decorations (add images later) */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image
            src="/leaf-blur-top-left.png"
            alt=""
            width={520}
            height={520}
            className="absolute -top-10 -left-16 hidden w-[380px] opacity-70 sm:block"
          />
          <Image
            src="/leaf-blur-top-right.png"
            alt=""
            width={520}
            height={520}
            className="absolute -top-10 -right-16 hidden w-[380px] opacity-70 sm:block"
          />
          <Image
            src="/leaf-blur-bottom-left.png"
            alt=""
            width={520}
            height={520}
            className="absolute -bottom-16 -left-12 hidden w-[360px] opacity-80 sm:block"
          />
        </div>

        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-16">
          {/* Section Header */}
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <h2 className="mt-5 font-serif text-4xl leading-[1.05] font-medium tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
                <CmsText>Seven ways efficiency</CmsText>
                <br />
                <span className="text-primary">
                  <CmsText>becomes sustainability.</CmsText>
                </span>
              </h2>

              <div className="mt-5 flex items-center gap-3">
                <span className="bg-primary/50 h-px w-12" />
                <Leaf className="text-primary h-4 w-4" strokeWidth={1.5} />
                <span className="bg-primary/50 h-px w-12" />
              </div>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
                <CmsText>
                  Smarter systems. Lower emissions. A cleaner tomorrow — built
                  into every step of what we do.
                </CmsText>
              </p>
            </div>
          </Reveal>

          {/* Infographic */}
          <div className="relative mt-12 lg:mt-14 lg:h-[640px]">
            {/* Connector lines — drawn on top of the illustration, each ending at its own point */}
            <svg
              aria-hidden
              viewBox="0 0 560 640"
              fill="none"
              className="text-primary/70 pointer-events-none absolute top-0 left-1/2 z-20 hidden h-[640px] w-[560px] -translate-x-1/2 lg:block"
            >
              {/* Each line ends at its own point on the illustration */}
              {/* left cards */}
              <path
                d="M0 75 C 90 75, 110 125, 175 195"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* <circle cx="175" cy="125" r="3" fill="currentColor" /> */}
              <path
                d="M0 245 C 60 245, 90 285, 135 285"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* <circle cx="135" cy="285" r="3" fill="currentColor" /> */}
              <path
                d="M0 415 C 100 415, 130 375, 195 325"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* <circle cx="195" cy="375" r="3" fill="currentColor" /> */}
              {/* right cards */}
              <path
                d="M560 75 C 470 75, 450 110, 340 210"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* <circle cx="395" cy="110" r="3" fill="currentColor" /> */}
              <path
                d="M560 245 C 500 245, 480 215, 440 265"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* <circle cx="440" cy="215" r="3" fill="currentColor" /> */}
              <path
                d="M560 415 C 470 415, 440 355, 385 345"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* <circle cx="385" cy="355" r="3" fill="currentColor" /> */}
              {/* bottom card */}
              <path
                d="M280 490 C 280 460, 300 440, 300 365"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* <circle cx="300" cy="415" r="3" fill="currentColor" /> */}
            </svg>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)_minmax(0,1fr)] lg:gap-x-10">
              {/* Left column */}
              <div className="flex flex-col gap-5">
                {leftPractices.map((practice, i) => (
                  <Reveal key={practice.title} delay={i * 0.08}>
                    <PracticeCard
                      practice={practice}
                      side="left"
                      imageSide={i % 2 === 0 ? "left" : "right"}
                    />
                  </Reveal>
                ))}
              </div>

              {/* Centre illustration */}
              <Reveal className="relative z-10 order-first lg:order-none">
                <div className="relative mx-auto aspect-square w-full max-w-[420px] lg:aspect-auto lg:h-[540px] lg:max-w-none">
                  <Image
                    src="/plant-illustration.png"
                    alt="Casilica solar-powered, green-certified manufacturing plant"
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 80vw, 480px"
                  />
                </div>
              </Reveal>

              {/* Right column */}
              <div className="flex flex-col gap-5">
                {rightPractices.map((practice, i) => (
                  <Reveal key={practice.title} delay={i * 0.08}>
                    <PracticeCard
                      practice={practice}
                      side="right"
                      imageSide={i % 2 === 0 ? "right" : "left"}
                    />
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Bottom centre card */}
            {bottomPractice && (
              <div className="mt-5 flex justify-center lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0">
                <Reveal className="w-full max-w-[460px] lg:pointer-events-auto">
                  <div className="relative h-full">
                    <PracticeCard practice={bottomPractice} imageSide="left" />
                    {/* Vertical connector up to the illustration */}
                    {/* <span
                      aria-hidden
                      className="bg-primary/70 pointer-events-none absolute bottom-full left-1/2 hidden h-6 w-px lg:block"
                    /> */}
                    <span
                      aria-hidden
                      className="bg-primary pointer-events-none absolute top-0 left-1/2 hidden h-2 w-2 -translate-x-1/2 rounded-full lg:block"
                    />
                  </div>
                </Reveal>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="bg-white py-16 md:py-24">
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
      </section> */}

      <CtaSection />
    </div>
  );
}
