import {
  CmsImage as Image,
  CmsText,
  CmsLink as Link,
} from "@/components/cms/content";

import type { Metadata } from "next";

import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { getJobs } from "@/lib/data-fetchers";
import { siteConfig } from "@/config/site";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: `Careers | ${siteConfig.name}`,
  description:
    "Engineering-led work on the humidity control systems that keep pharma, food, EV and industrial facilities running across India.",
};

export default async function CareersPage() {
  const jobOpenings = await getJobs();
  return (
    <>
      {/* Hero */}
      <section className="relative isolate min-h-[680px] overflow-hidden bg-primary-dark pt-32 pb-12 md:min-h-[760px] md:pt-40 md:pb-16">
        <Image
          src="/new/factory.webp"
          alt="Aerial view of a modern industrial facility surrounded by greenery"
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark/95 via-primary-dark/75 to-primary-dark/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-dark/90 via-transparent to-primary-dark/20"
        />

        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[1800px] flex-col justify-between px-5 sm:px-6 md:min-h-[600px] md:px-12 lg:px-24">
          <div className="max-w-4xl">
            <Reveal delay={0.05}>
              {/* <p className="mb-5 text-xs font-bold tracking-[0.2em] text-primary-light uppercase sm:text-sm">
                <CmsText>A career with room to grow</CmsText>
              </p> */}
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="max-w-4xl text-4xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                <CmsText>The next five years are ours to build.</CmsText>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed font-medium text-zinc-200 sm:text-lg md:text-xl">
                <CmsText>
                  Join a growing engineering company where the work is real, the
                  scope is still being written, and you can help shape what comes
                  next.
                </CmsText>
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <a
                  href="#open-positions"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <CmsText>Explore open roles</CmsText>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#why-join-us"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <CmsText>Our approach</CmsText>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.35} className="mt-12 self-start">
            <div className="flex divide-x divide-white/15 rounded-2xl border border-white/15 bg-primary-dark/45 backdrop-blur-md">
              <div className="px-5 py-4 sm:px-7 sm:py-5">
                <div className="flex items-baseline text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  <AnimatedCounter value={2} />
                </div>
                <div className="mt-1 max-w-[9.5rem] text-[10px] leading-snug font-medium tracking-wider text-zinc-300 uppercase sm:text-[11px]">
                  <CmsText>Pre-engineered Factories</CmsText>
                </div>
              </div>
              <div className="px-5 py-4 sm:px-7 sm:py-5">
                <div className="flex items-baseline text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  <AnimatedCounter value={jobOpenings.length} />
                </div>
                <div className="mt-1 max-w-[9.5rem] text-[10px] leading-snug font-medium tracking-wider text-zinc-300 uppercase sm:text-[11px]">
                  <CmsText>Open Positions</CmsText>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="why-join-us"
        aria-labelledby="why-join-us-heading"
        className="bg-white py-16 md:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1800px] gap-8 px-5 sm:px-6 md:px-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-24">
          <Reveal>
            <h2
              id="why-join-us-heading"
              className="max-w-md text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl"
            >
              <CmsText>
                This is a growing company. That&apos;s the whole pitch.
              </CmsText>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-zinc-600 md:text-lg">
              <p>
                <CmsText>
                  We&apos;re not a hundred-year-old name with a settled
                  organisation chart and a slow clock. Casilica is twelve years
                  old, growing in double digits, and still deciding what its
                  next five years look like. If that sounds unstable, it
                  isn&apos;t, it means the work is real, the scope is still
                  being written, and the people in the room right now are the
                  ones who&apos;ll define what this company becomes.
                </CmsText>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="how-we-work-heading"
        className="relative overflow-hidden bg-zinc-50 py-16 md:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[120px]"
        />
        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Reveal>
            <div className="mb-10 max-w-3xl md:mb-14">
              <h2
                id="how-we-work-heading"
                className="text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl"
              >
                <CmsText>Built to move, not to settle.</CmsText>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 md:text-lg">
                <CmsText>
                  We don&apos;t have tenure ladders or seats you grow old in.
                  Roles here expand because the company is expanding, which
                  means the people in them have to expand too.
                </CmsText>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative grid overflow-hidden border-y border-white/10 bg-primary-dark text-white md:grid-cols-[0.7fr_1.3fr]">
              <div className="relative flex min-h-48 flex-col justify-end overflow-hidden border-b border-white/10 p-6 sm:p-9 md:border-r md:border-b-0 md:p-10 lg:p-12">
                <p className="relative z-10 max-w-[14ch] text-xl leading-snug font-medium tracking-tight text-white/75 sm:text-2xl">
                  <CmsText>Impact is what moves us forward.</CmsText>
                </p>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-9 md:p-10 lg:p-14">
                <p className="max-w-4xl text-left text-balance text-[clamp(2rem,4.5vw,4.5rem)] leading-[1.08] font-medium tracking-[-0.045em]">
                  <CmsText>We measure</CmsText>{" "}
                  <span className="text-primary-light">
                    <CmsText>contribution</CmsText>
                  </span>
                  <CmsText>, not attendance;</CmsText>{" "}
                  <span className="text-primary-light">
                    <CmsText>output</CmsText>
                  </span>
                  <CmsText>, not seniority.</CmsText>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 grid gap-5 text-base leading-relaxed text-zinc-600 md:grid-cols-2 md:gap-10 md:text-lg">
              <p>
                <CmsText>
                  That&apos;s deliberate: a company growing the way we are
                  can&apos;t afford to carry weight it isn&apos;t getting lift
                  from.
                </CmsText>
              </p>
              <p>
                <CmsText>
                  What that means in practice, ownership comes early,
                  decisions move fast, and the ceiling on a role is set by the
                  person in it, not by a job description. It also means this
                  isn&apos;t the place for someone looking for a fixed lane and
                  a quiet decade. We&apos;re honest about that upfront, because
                  the people who do well here are the ones who wanted exactly
                  this.
                </CmsText>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Open Positions */}
      <section
        id="open-positions"
        aria-labelledby="open-positions-heading"
        className="relative bg-white py-16 md:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Reveal>
            <div className="mb-10 max-w-2xl md:mb-12">
              <h2
                id="open-positions-heading"
                className="text-3xl leading-[1.2] tracking-tight text-zinc-900 sm:text-4xl"
              >
                {jobOpenings.length}
                {jobOpenings.length === 1 ? (
                  <CmsText> role open right now.</CmsText>
                ) : (
                  <CmsText> roles open right now.</CmsText>
                )}
              </h2>
            </div>
          </Reveal>

          {jobOpenings.length > 0 ? (
            <ul className="grid grid-cols-1 border-t border-zinc-900 md:grid-cols-2">
              {jobOpenings.map((job) => (
                <li
                  key={job.slug}
                  className="min-w-0 border-b border-zinc-200 py-8 md:py-10 md:odd:border-r md:odd:pr-10 md:even:pl-10 lg:odd:pr-14 lg:even:pl-14"
                >
                  <Link
                    href={`/careers/${job.slug}`}
                    aria-labelledby={`position-${job.slug}`}
                    className="group focus-visible:outline-primary flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-8"
                  >
                    <span className="text-primary text-xs leading-relaxed font-semibold tracking-[0.1em] uppercase">
                      <CmsText>{job.department}</CmsText>
                    </span>
                    <h3
                      id={`position-${job.slug}`}
                      className="group-hover:text-primary group-focus-visible:text-primary mt-5 max-w-[26ch] text-2xl leading-snug tracking-tight text-zinc-900 transition-colors lg:text-3xl"
                    >
                      <CmsText>{job.title}</CmsText>
                    </h3>
                    <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-zinc-600">
                      <CmsText>{job.summary}</CmsText>
                    </p>
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-5 pt-8 md:pt-10">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-500">
                        <span>
                          <CmsText>{job.location}</CmsText>
                        </span>
                        <span aria-hidden="true" className="text-zinc-300">
                          /
                        </span>
                        <span>
                          <CmsText>{job.type}</CmsText>
                        </span>
                      </div>
                      <span className="text-primary inline-flex shrink-0 items-center gap-2 text-sm font-semibold">
                        <span className="decoration-primary/40 underline-offset-4 group-hover:underline group-focus-visible:underline">
                          <CmsText>View & Apply</CmsText>
                        </span>
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="border-t border-zinc-900 py-8 text-base text-zinc-600">
              <CmsText>There are no open positions right now.</CmsText>
            </p>
          )}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
