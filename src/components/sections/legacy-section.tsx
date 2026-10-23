"use client";

import { CmsText } from "@/components/cms/content";
import { CmsImage as Image } from "@/components/cms/content";
import { CmsLink as Link } from "@/components/cms/content";
import { ArrowRight } from "lucide-react";

import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import {
  legacyPrinciples as principles,
  legacyStats as stats,
  type LegacyPrinciple,
} from "@/config/legacy";

// Photo for each principle (same order as legacyPrinciples).
// Drop the photos into /public/legacy/ - if one is missing, a soft gradient
// is shown instead of a broken image.
const timeline = [
  { image: "/legacy/1.png" },
  { image: "/legacy/2.png" },
  { image: "/legacy/3.png" },
  { image: "/legacy/4.png" },
];

function TimelineCard({
  principle,
  number,
  image,
  side,
}: {
  principle: LegacyPrinciple;
  number: string;
  image: string;
  side: "left" | "right";
}) {
  return (
    <div
      className="group relative flex flex-col gap-6 rounded-3xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6 xl:h-[260px] xl:flex-row xl:items-center xl:gap-8 xl:p-8"
      style={{ borderColor: "var(--crystal-200)" }}
    >
      {/* Photo with ghost number */}
      <div
        className={`relative order-first h-48 w-full shrink-0 overflow-hidden rounded-2xl xl:h-[190px] xl:w-[190px] ${
          side === "left" ? "xl:order-last" : "xl:order-first"
        }`}
        style={{
          background:
            "linear-gradient(145deg, var(--crystal-100), var(--crystal-200))",
        }}
      >
        <Image
          src={image}
          alt={principle.title}
          fill
          sizes="(min-width: 1280px) 190px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute top-1 left-3 text-5xl leading-none font-black tracking-tighter text-white/70 select-none"
        >
          {number}
        </span>
      </div>

      {/* Icon + text */}
      <div className="flex min-w-0 flex-1 gap-5">
        <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-sm transition-transform duration-300 group-hover:scale-110 min-[1500px]:flex sm:flex xl:hidden">
          <principle.icon className="h-5 w-5" strokeWidth={1.5} />
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-semibold tracking-tight text-zinc-900">
            <CmsText>{principle.title}</CmsText>
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600">
            <CmsText>{principle.description}</CmsText>
          </p>

          <Link
            href="/about"
            className="text-primary hover:text-primary-dark mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-bold tracking-wider uppercase transition-colors"
          >
            <CmsText>Read more</CmsText>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <div className="group-hover:bg-primary mt-3 h-[2px] w-10 rounded-full bg-zinc-200 transition-all duration-300 group-hover:w-24" />
        </div>
      </div>
    </div>
  );
}

export function LegacySection() {
  return (
    <section
      id="legacy"
      className="border-crystal-200 relative overflow-hidden border-t py-20 text-zinc-900 md:py-28 lg:py-32"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, var(--crystal-50) 100%)",
        borderColor: "var(--crystal-200)",
      }}
    >
      {/* Ghost Numeral */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-6 -right-6 text-[26vw] leading-none font-black tracking-tighter text-zinc-100 select-none lg:top-0 lg:text-[18vw]"
      >
        <CmsText>40+</CmsText>
      </div>

      <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="bg-primary h-px w-8" />
                <span className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
                  <CmsText>Our Journey</CmsText>
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl leading-[1.15] font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
                <CmsText>We&apos;re building a</CmsText>
                <CmsText> </CmsText>
                <span className="text-primary decoration-primary/30 underline underline-offset-8">
                  <CmsText>legacy</CmsText>
                </span>
                <CmsText>, not a quarter.</CmsText>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed font-medium text-zinc-600 lg:text-lg">
                <CmsText>
                  Short-term wins are easy to chase and easy to lose. We&apos;d
                  rather be the system still running, still trusted, twenty
                  years from now, and we design every decision, from rotor
                  material to after-sales service, around that.
                </CmsText>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3} className="shrink-0">
            <div
              className="flex divide-x rounded-3xl border shadow-sm"
              style={{
                borderColor: "var(--crystal-200)",
                background:
                  "linear-gradient(145deg, #ffffff, var(--crystal-50))",
              }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                    <AnimatedCounter value={stat.value} />
                    <span className="text-primary">
                      <CmsText>{stat.suffix}</CmsText>
                    </span>
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] leading-snug font-semibold tracking-wider text-zinc-500 uppercase">
                    <CmsText>{stat.label}</CmsText>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Zig-zag timeline */}
        <StaggerGroup className="relative mt-16 md:mt-20">
          {/* vertical line: left edge on mobile, centre on desktop */}
          <div
            aria-hidden
            className="via-primary/30 to-primary/10 absolute top-0 bottom-0 left-[7px] w-px bg-gradient-to-b from-transparent xl:left-1/2"
          />

          {principles.map((principle, i) => {
            const side = i % 2 === 0 ? "left" : "right";
            const meta = timeline[i] ?? { image: "" };
            const number = String(i + 1).padStart(2, "0");

            const card = (
              <TimelineCard
                principle={principle}
                number={number}
                image={meta.image}
                side={side}
              />
            );

            return (
              <StaggerItem
                key={principle.title}
                className={`relative pb-12 pl-9 xl:grid xl:grid-cols-[1fr_120px_1fr] xl:pb-0 xl:pl-0 ${
                  i > 0 ? "xl:-mt-10" : ""
                }`}
              >
                {/* dot on the line */}
                <span
                  aria-hidden
                  className="bg-primary absolute top-6 left-0 z-10 h-3.5 w-3.5 rounded-full shadow-[0_0_0_6px_rgba(49,103,91,0.08)] ring-4 ring-white xl:top-1/2 xl:left-1/2 xl:-translate-x-1/2 xl:-translate-y-1/2"
                />

                {side === "left" ? card : <div className="hidden xl:block" />}
                <div className="hidden xl:block" />
                {side === "left" ? <div className="hidden xl:block" /> : card}
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
