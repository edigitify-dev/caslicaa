import type { Metadata } from "next";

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
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 bg-primary-dark pb-16 pt-32 md:pb-20 md:pt-40">
        {/* Grid Texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 80%)",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 80%)",
          }}
        />

        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-primary-light/20 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Reveal>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                  Efficiency is the{" "}
                  <span className="inline-block pr-1 text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-primary">
                    sustainability strategy.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                  The most sustainable dehumidifier is the one that removes
                  moisture using the least energy per kilogram. We design for
                  that number first, and it happens to be the same direction
                  the world&apos;s sustainability goals point toward.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="shrink-0">
              <div className="flex divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={sustainabilityPractices.length} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Design Practices
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={sdgGoals.length} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    UN SDGs Aligned
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SDG Alignment */}
      <section className="relative bg-zinc-50 py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <Reveal className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 leading-[1.2]">
              Where this lines up with the{" "}
              <span className="text-primary">UN SDGs</span>
            </h2>
          </Reveal>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sdgGoals.map((goal) => (
              <StaggerItem key={goal.code}>
                <div className="h-full rounded-2xl border-l-4 border-primary bg-white p-6 shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {goal.code}
                  </span>
                  <p className="mt-2 text-base font-bold tracking-tight text-zinc-900 leading-snug">
                    {goal.title}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.2}>
            <p className="mt-10 max-w-3xl text-sm leading-relaxed text-zinc-500 md:text-base">
              We&apos;re a manufacturer, not a policy body. We&apos;re not
              claiming formal reporting status here. But these UN Sustainable
              Development Goals describe, almost exactly, what
              energy-efficient engineering already does: less power drawn,
              less waste generated, less carbon emitted per unit of output.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Practices */}
      <section className="relative bg-white py-16 md:py-20 lg:py-24 border-t border-black/5">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <Reveal className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 leading-[1.2]">
              Seven ways this shows up in{" "}
              <span className="text-primary">how we build</span>
            </h2>
          </Reveal>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {sustainabilityPractices.map((practice) => (
              <StaggerItem key={practice.number}>
                <div className="group flex h-full gap-5 rounded-3xl border border-black/5 bg-zinc-50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:bg-white hover:shadow-xl md:p-7">
                  <div className="flex flex-col items-center gap-3 shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      <practice.icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-zinc-300">
                      {practice.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                      {practice.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 md:text-base">
                      {practice.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
