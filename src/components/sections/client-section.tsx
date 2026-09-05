"use client";

import React from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";

const allClients = [
  "/client/Dwoxk6lW0AElJ2S 11.jpg",
  "/client/ITF_logo_JPG.jpg",
  "/client/l1.jpg",
  "/client/l2.jpg",
  "/client/l3.jpg",
  "/client/l4.jpg",
  "/client/l5.jpg",
  "/client/l6.jpg",
  "/client/l7.jpg",
  "/client/l8.jpg",
  "/client/l9.jpg",
  "/client/l10.jpg",
  "/client/l11.jpg",
  "/client/l12.jpg",
  "/client/l13.jpg",
];

const rowOne = allClients.slice(0, 8);
const rowTwo = allClients.slice(8);

const edgeFadeStyle = {
  maskImage:
    "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
};

function LogoItem({ src }: { src: string }) {
  return (
    <div className="group relative flex h-24 w-56 shrink-0 items-center justify-center px-4 transition-all duration-300 md:h-28 md:w-72">
      <div className="relative h-20 w-52 md:h-24 md:w-64">
        <Image
          src={src}
          alt="Client logo"
          fill
          className="object-contain mix-blend-multiply opacity-100 transition-transform duration-300 group-hover:scale-105"
          sizes="320px"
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
  const track = [...logos, ...logos];
  return (
    <div className="relative overflow-hidden py-4" style={edgeFadeStyle}>
      <div
        className="flex w-max items-center gap-6 md:gap-10"
        style={{
          animation: `marquee-${direction} ${duration}s linear infinite`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.animationPlayState = "paused";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.animationPlayState = "running";
        }}
      >
        {track.map((client, index) => (
          <LogoItem key={`${client}-${index}`} src={client} />
        ))}
      </div>
    </div>
  );
}

export function ClientSection() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-20 lg:py-24 border-t border-zinc-100">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-24">
        <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Reveal>
              <div className="mb-3 text-xs font-black text-primary uppercase tracking-[0.2em]">
                CLIENT PORTFOLIO
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mb-4 text-2xl font-bold leading-[1.2] tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
                Trusted across India&apos;s largest enterprises
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="max-w-sm text-sm font-medium leading-relaxed text-zinc-500 md:text-base">
                From global banks to Fortune 500 manufacturers, enterprises rely on us to deliver PAN-India climate control infrastructure.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <div className="flex items-center gap-10 md:gap-14">
              <div>
                <div className="mb-1 text-2xl font-bold text-zinc-900 md:text-3xl">2,300+</div>
                <div className="text-xs font-medium text-zinc-500">Enterprises served</div>
              </div>
              <div className="h-10 w-px bg-zinc-200" />
              <div>
                <div className="mb-1 text-2xl font-bold text-zinc-900 md:text-3xl">250+</div>
                <div className="text-xs font-medium text-zinc-500">Technology experts</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.3}>
        <div className="space-y-4 md:space-y-6">
          <MarqueeRow logos={rowOne} direction="left" duration={38} />
          <MarqueeRow logos={rowTwo} direction="right" duration={34} />
        </div>
      </Reveal>
    </section>
  );
}
