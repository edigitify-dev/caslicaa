import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Clock, Mail, MapPin } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { careerDepartments, careerValues } from "@/config/careers";
import { getJobs } from "@/lib/data-fetchers";
import { siteConfig } from "@/config/site";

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
      <section className="relative overflow-hidden border-b border-white/5 bg-primary-dark pb-16 pt-24 pb-14 md:pb-20 md:pt-40">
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

        <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Reveal>
                <div className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-primary-light">
                  CAREERS
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                  Build the systems that keep India&apos;s industries dry.
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                  We engineer, build and service humidity-control systems for
                  pharma, food, EV and industrial clients across India. It&apos;s
                  technical work with a physical result: you can walk into the
                  facilities running on what you built.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.3} className="shrink-0">
              <div className="flex divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={250} />
                    <span className="text-primary-light">+</span>
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Technology Experts
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={2} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Pre-engineered Factories
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={jobOpenings.length} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] font-medium uppercase leading-snug tracking-wider text-zinc-500">
                    Open Positions
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative bg-zinc-50 py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Reveal>
            <div className="mb-10 max-w-2xl md:mb-14">
              <div className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-primary">
                WHY CASILICA
              </div>
              <h2 className="text-2xl font-bold leading-[1.2] tracking-tight text-zinc-900 sm:text-3xl">
                Technical work, built for the long term.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {careerValues.map((value, index) => (
              <Reveal key={value.title} delay={Math.min(index, 3) * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/10 md:p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light text-white shadow-md shadow-primary/20 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6">
                    <value.icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-zinc-900 md:text-lg">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="relative bg-white py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Reveal>
            <div className="mb-10 max-w-2xl md:mb-14">
              <div className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-primary">
                OPEN POSITIONS
              </div>
              <h2 className="text-2xl font-bold leading-[1.2] tracking-tight text-zinc-900 sm:text-3xl">
                {jobOpenings.length} roles open right now.
              </h2>
            </div>
          </Reveal>

          <div className="overflow-hidden rounded-3xl border border-black/5 bg-zinc-50 divide-y divide-black/5">
            {jobOpenings.map((job, index) => (
              <Reveal key={job.slug} delay={Math.min(index, 5) * 0.06}>
                <Link
                  href={`/careers/${job.slug}`}
                  className="group flex flex-col gap-4 p-6 transition-colors duration-300 hover:bg-white sm:flex-row sm:items-center sm:justify-between md:p-7"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                      {job.department}
                    </span>
                    <h3 className="mt-2 text-base font-bold tracking-tight text-zinc-900 md:text-lg">
                      {job.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-zinc-500">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-sm font-bold text-primary">
                    View & Apply
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="relative bg-zinc-50 py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Reveal>
            <div className="mb-10 max-w-2xl md:mb-14">
              <div className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-primary">
                WHERE YOU&apos;D WORK
              </div>
              <h2 className="text-2xl font-bold leading-[1.2] tracking-tight text-zinc-900 sm:text-3xl">
                Every open role sits within one of five functions.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 md:text-lg">
                Don&apos;t see the right opening above? If your background fits
                one of these, we still want to hear from you.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careerDepartments.map((dept, index) => (
              <Reveal key={dept.title} delay={Math.min(index, 5) * 0.06}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/10 md:p-7">
                  <dept.icon
                    aria-hidden
                    strokeWidth={1}
                    className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 text-primary/[0.05] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-6"
                  />
                  <div className="relative z-10 mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-500 ease-out group-hover:scale-110">
                    <dept.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="relative z-10 text-base font-bold tracking-tight text-zinc-900 md:text-lg">
                    {dept.title}
                  </h3>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed text-zinc-500">
                    {dept.description}
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                      `Career interest — ${dept.title}`
                    )}`}
                    className="relative z-10 mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary"
                  >
                    Express interest
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Footer CTA */}
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col items-center gap-6 rounded-[2rem] border border-black/5 bg-white px-6 py-10 text-center shadow-sm md:mt-14 md:px-12 md:py-12">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Mail className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 md:text-xl">
                  Don&apos;t see the right fit?
                </h3>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-500 md:text-base">
                  Send us your resume anyway. We keep every application on file
                  and reach out when something matches.
                </p>
              </div>
              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                  "Career interest — General"
                )}`}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:scale-105 hover:bg-primary-hover hover:shadow-primary/40"
              >
                Send Your Resume
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
