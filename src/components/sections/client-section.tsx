"use client";

import { CmsText, CmsImage as Image } from "@/components/cms/content";
import React from "react";

import { Reveal } from "@/components/motion/reveal";

// Same 15 logos as before - only the look changed.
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

// Three rows of five, like the client's reference design.
const rows = [
  { logos: allClients.slice(0, 5), direction: "left" as const, duration: 100 },
  {
    logos: allClients.slice(5, 10),
    direction: "right" as const,
    duration: 120,
  },
  {
    logos: allClients.slice(10, 15),
    direction: "left" as const,
    duration: 110,
  },
];

const edgeFadeStyle: React.CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
};

const dotStyle: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(rgba(148,163,184,0.55) 1.5px, transparent 1.5px)",
  backgroundSize: "14px 14px",
};

function LogoItem({ src, index }: { src: string; index: number }) {
  return (
    // Fixed slot width + padding (not flex gap) keeps both groups exactly
    // equal width, which is what makes the -50% loop seamless.
    <div className="flex h-16 w-36 shrink-0 items-center justify-center px-3 sm:h-20 sm:w-44 sm:px-4 lg:h-20 lg:w-52 lg:px-6">
      <div className="relative h-10 w-full opacity-90 transition duration-300 hover:scale-110 hover:opacity-100 sm:h-12 lg:h-24">
        <Image
          src={src}
          alt={`Client logo ${index + 1}`}
          fill
          className="object-contain"
          sizes="208px"
        />
      </div>
    </div>
  );
}

function MarqueeRow({
  logos,
  direction,
  duration,
}: {
  logos: string[];
  direction: "left" | "right";
  duration: number;
}) {
  // 5 logos repeated 3x so one group is always wider than the screen, then
  // two identical groups and translate by -50% for an endless loop.
  const group = [...logos, ...logos, ...logos];

  const renderGroup = (suffix: "a" | "b") => (
    <div className="flex shrink-0 items-center" aria-hidden={suffix === "b"}>
      {group.map((client, index) => (
        <LogoItem
          key={`${suffix}-${client}-${index}`}
          src={client}
          index={index}
        />
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden" style={edgeFadeStyle}>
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
    <section className="relative overflow-hidden bg-white py-14 md:py-16 lg:py-20">
      <style>
        {`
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
      `}
      </style>

      {/* soft background wash (top-right), swap for a building image if you have one */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[55%]"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(226,232,240,0.7), rgba(255,255,255,0) 70%)",
        }}
      />

      {/* dotted accent on the left */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[165px] left-2 hidden h-14 w-14 lg:block"
        style={dotStyle}
      />

      {/* Header */}
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-24">
        <div className="mb-10 flex flex-col gap-8 md:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="bg-primary h-px w-10" />
                <span className="text-primary text-[11px] font-medium tracking-[0.25em] uppercase">
                  <CmsText>Our Clients</CmsText>
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mb-5 text-3xl leading-[1.1] font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
                <CmsText>
                  Trusted across India&apos;s largest enterprises
                </CmsText>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="max-w-md text-sm leading-relaxed text-zinc-600 md:text-base">
                <CmsText>
                  From global banks to Fortune 500 manufacturers, enterprises
                  rely on us to deliver PAN-India climate control
                  infrastructure.
                </CmsText>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <div className="flex items-center gap-8 md:gap-12 lg:pr-4">
              <div>
                <div className="text-primary mb-1 text-2xl font-bold md:text-4xl">
                  <CmsText>2,300+</CmsText>
                </div>
                <div className="text-sm text-zinc-500">
                  <CmsText>Enterprises served</CmsText>
                </div>
              </div>
              <div className="h-14 w-px bg-zinc-200" />
              <div>
                <div className="text-primary mb-1 text-2xl font-bold md:text-4xl">
                  <CmsText>250+</CmsText>
                </div>
                <div className="text-sm text-zinc-500">
                  <CmsText>Technology experts</CmsText>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Logo wall: no cards, three rows moving in alternating directions */}
      <Reveal delay={0.3}>
        <div className="relative space-y-4 bg-gradient-to-b from-white via-slate-50/70 to-white py-4 sm:space-y-6 sm:py-6 lg:space-y-8">
          {rows.map((row, i) => (
            <MarqueeRow
              key={i}
              logos={row.logos}
              direction={row.direction}
              duration={row.duration}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
