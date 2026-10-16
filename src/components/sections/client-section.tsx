"use client";

import React from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";

const allClients = [
  "/client/1.png",
  "/client/2.png",
  "/client/3.png",
  "/client/4.png",
  "/client/5.png",
  "/client/6.png",
  "/client/7.png",
  "/client/8.png",
  "/client/9.png",
  "/client/10.png",
  "/client/11.png",
  "/client/12.png",
  "/client/13.png",
  "/client/14.png",
  "/client/15.png",
];

const rowOne = allClients.slice(0, 8);
const rowTwo = allClients.slice(8);

// Light pastel palette: [card tint, wave start, wave end]
const pastels = [
  { bg: "#fff1f4", from: "#fecdd3", to: "#fde1c8" }, // pink -> peach
  { bg: "#effbf4", from: "#bbf7d0", to: "#a5f3fc" }, // mint -> aqua
  { bg: "#eff6ff", from: "#bfdbfe", to: "#ddd6fe" }, // sky -> lavender
  { bg: "#fffbeb", from: "#fde68a", to: "#fed7aa" }, // lemon -> apricot
  { bg: "#f5f3ff", from: "#ddd6fe", to: "#fbcfe8" }, // lavender -> rose
  { bg: "#f0fdfa", from: "#99f6e4", to: "#bae6fd" }, // teal -> baby blue
];

const edgeFadeStyle: React.CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
};

const dotStyle: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(rgba(148,163,184,0.55) 1.5px, transparent 1.5px)",
  backgroundSize: "18px 18px",
};

/* Shared gradient defs (referenced by every card's wave) */
function PastelDefs() {
  return (
    <svg aria-hidden className="absolute h-0 w-0" focusable="false">
      <defs>
        {pastels.map((p, i) => (
          <linearGradient
            key={i}
            id={`pastel-wave-${i}`}
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop offset="0%" stopColor={p.from} />
            <stop offset="100%" stopColor={p.to} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}

function LogoCard({ src, colorIndex }: { src: string; colorIndex: number }) {
  const p = pastels[colorIndex % pastels.length];
  const id = colorIndex % pastels.length;

  return (
    <div
      className="group relative mr-5 flex h-32 w-56 shrink-0 items-center justify-center overflow-hidden rounded-3xl border border-white shadow-[0_8px_26px_rgba(15,23,42,0.07)] ring-1 ring-zinc-900/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(15,23,42,0.12)] md:mr-6 md:h-40 md:w-72"
      style={{
        background: `linear-gradient(180deg, #ffffff 25%, ${p.bg} 80%, var(--crystal-50) 100%)`,
      }}
    >
      {/* pastel wave */}
      <svg
        aria-hidden
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 w-full opacity-70"
      >
        <path
          d="M0 55 C 70 5, 140 25, 210 65 C 280 105, 340 80, 400 35 L400 120 L0 120 Z"
          fill={`url(#pastel-wave-${id})`}
        />
      </svg>

      <div className="relative z-10 h-16 w-4/5 md:h-24">
        <Image
          src={src}
          alt="Client logo"
          fill
          className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          sizes="288px"
        />
      </div>
    </div>
  );
}

function MarqueeRow({
  logos,
  direction,
  duration,
  colorOffset = 0,
}: {
  logos: string[];
  direction: "left" | "right";
  duration: number;
  colorOffset?: number;
}) {
  // Repeat logos inside one group so a single group is always wider than the
  // screen, then render two identical groups for a seamless -50% loop.
  const group = [...logos, ...logos];

  const renderGroup = (suffix: string) => (
    <div className="flex shrink-0 items-center" aria-hidden={suffix === "b"}>
      {group.map((client, index) => (
        <LogoCard
          key={`${suffix}-${client}-${index}`}
          src={client}
          colorIndex={index + colorOffset}
        />
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden py-6" style={edgeFadeStyle}>
      <div
        className={`client-marquee-track flex w-max ${
          direction === "left" ? "client-marquee-left" : "client-marquee-right"
        }`}
        style={{ animationDuration: `${duration}s` }}
      >
        {renderGroup("a")}
        {renderGroup("b")}
      </div>
    </div>
  );
}

export function ClientSection() {
  return (
    <section className="relative overflow-hidden border-t py-16 md:py-20 lg:py-24" style={{ background: "linear-gradient(180deg, #ffffff 0%, var(--crystal-50) 50%, #ffffff 100%)", borderColor: "var(--crystal-200)" }}>
      <style>{`
        @keyframes client-marquee-left {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes client-marquee-right {
          from { transform: translate3d(-50%, 0, 0); }
          to   { transform: translate3d(0, 0, 0); }
        }
        .client-marquee-track {
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .client-marquee-left  { animation-name: client-marquee-left; }
        .client-marquee-right { animation-name: client-marquee-right; }
        .client-marquee-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .client-marquee-track { animation: none; }
        }
      `}</style>

      <PastelDefs />
      <div
        aria-hidden
        className="bg-primary/5 pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full blur-3xl"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-6 md:px-12 lg:px-24">
        <div className="mb-10 flex flex-col gap-8 md:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Reveal>
              <div className="text-primary mb-3 text-xs font-black tracking-[0.2em] uppercase">
                CLIENT PORTFOLIO
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mb-4 text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
                Trusted across India&apos;s largest enterprises
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="max-w-sm text-sm leading-relaxed font-medium text-zinc-500 md:text-base">
                From global banks to Fortune 500 manufacturers, enterprises rely
                on us to deliver PAN-India climate control infrastructure.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <div className="flex items-center gap-10 md:gap-14">
              <div>
                <div className="mb-1 text-2xl font-bold text-zinc-900 md:text-3xl">
                  2,300+
                </div>
                <div className="text-xs font-medium text-zinc-500">
                  Enterprises served
                </div>
              </div>
              <div className="h-10 w-px bg-zinc-200" />
              <div>
                <div className="mb-1 text-2xl font-bold text-zinc-900 md:text-3xl">
                  250+
                </div>
                <div className="text-xs font-medium text-zinc-500">
                  Technology experts
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.3}>
        <div className="relative space-y-1 md:space-y-2">
          <MarqueeRow
            logos={rowOne}
            direction="left"
            duration={60}
            colorOffset={0}
          />
          <MarqueeRow
            logos={rowTwo}
            direction="right"
            duration={55}
            colorOffset={3}
          />
        </div>
      </Reveal>
    </section>
  );
}
