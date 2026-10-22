
import { CmsText, CmsAnchor, CmsLink as Link } from "@/components/cms/content";





import type { Metadata } from "next";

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
      <section className="bg-primary-dark relative overflow-hidden border-b border-white/5 pt-24 pb-14 pb-16 md:pt-40 md:pb-20">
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
        <div className="bg-primary/20 pointer-events-none absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full blur-[140px]" />
        <div className="bg-primary-light/20 pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <Reveal>
                <div className="text-primary-light mb-4 text-xs font-black tracking-[0.2em] uppercase">
                  <CmsText>CAREERS</CmsText>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  <CmsText>
                    Build the systems that keep India&apos;s industries dry.
                  </CmsText>
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 text-base leading-relaxed font-medium text-zinc-400 lg:text-lg">
                  <CmsText>
                    We engineer, build and service humidity-control systems for
                    pharma, food, EV and industrial clients across India.
                    It&apos;s technical work with a physical result: you can
                    walk into the facilities running on what you built.
                  </CmsText>
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.3} className="shrink-0">
              <div className="flex divide-x divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={250} />
                    <span className="text-primary-light">
                      <CmsText>+</CmsText>
                    </span>
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] leading-snug font-medium tracking-wider text-zinc-500 uppercase">
                    <CmsText>Technology Experts</CmsText>
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={2} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] leading-snug font-medium tracking-wider text-zinc-500 uppercase">
                    <CmsText>Pre-engineered Factories</CmsText>
                  </div>
                </div>
                <div className="px-6 py-5 md:px-8 md:py-6">
                  <div className="flex items-baseline text-3xl font-bold tracking-tight text-white lg:text-4xl">
                    <AnimatedCounter value={jobOpenings.length} />
                  </div>
                  <div className="mt-1 max-w-[9.5rem] text-[11px] leading-snug font-medium tracking-wider text-zinc-500 uppercase">
                    <CmsText>Open Positions</CmsText>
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
              <div className="text-primary mb-3 text-xs font-black tracking-[0.2em] uppercase">
                <CmsText>WHY CASILICA</CmsText>
              </div>
              <h2 className="text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl">
                <CmsText>Technical work, built for the long term.</CmsText>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {careerValues.map((value, index) => (
              <Reveal key={value.title} delay={Math.min(index, 3) * 0.08}>
                <div className="group hover:border-primary/20 hover:shadow-primary/10 relative h-full overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-7">
                  <div className="from-primary to-primary-light shadow-primary/20 mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6">
                    <value.icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-zinc-900 md:text-lg">
                    <CmsText>{value.title}</CmsText>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    <CmsText>{value.description}</CmsText>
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
              <div className="text-primary mb-3 text-xs font-black tracking-[0.2em] uppercase">
                <CmsText>OPEN POSITIONS</CmsText>
              </div>
              <h2 className="text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl">
                <CmsText>{jobOpenings.length}</CmsText>
                <CmsText> roles open right now.</CmsText>
              </h2>
            </div>
          </Reveal>

          <div className="divide-y divide-black/5 overflow-hidden rounded-3xl border border-black/5 bg-zinc-50">
            {jobOpenings.map((job, index) => (
              <Reveal key={job.slug} delay={Math.min(index, 5) * 0.06}>
                <Link
                  href={`/careers/${job.slug}`}
                  className="group flex flex-col gap-4 p-6 transition-colors duration-300 hover:bg-white sm:flex-row sm:items-center sm:justify-between md:p-7"
                >
                  <div>
                    <span className="bg-primary/10 text-primary inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase">
                      <CmsText>{job.department}</CmsText>
                    </span>
                    <h3 className="mt-2 text-base font-bold tracking-tight text-zinc-900 md:text-lg">
                      <CmsText>{job.title}</CmsText>
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-zinc-500">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" />
                        <CmsText>{job.location}</CmsText>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        <CmsText>{job.type}</CmsText>
                      </span>
                    </div>
                  </div>
                  <div className="text-primary flex shrink-0 items-center gap-2 text-sm font-bold">
                    <CmsText>View & Apply</CmsText>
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
              <div className="text-primary mb-3 text-xs font-black tracking-[0.2em] uppercase">
                <CmsText>WHERE YOU&apos;D WORK</CmsText>
              </div>
              <h2 className="text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl">
                <CmsText>
                  Every open role sits within one of five functions.
                </CmsText>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 md:text-lg">
                <CmsText>
                  Don&apos;t see the right opening above? If your background
                  fits one of these, we still want to hear from you.
                </CmsText>
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careerDepartments.map((dept, index) => (
              <Reveal key={dept.title} delay={Math.min(index, 5) * 0.06}>
                <div className="group hover:border-primary/20 hover:shadow-primary/10 relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-7">
                  <dept.icon
                    aria-hidden
                    strokeWidth={1}
                    className="text-primary/[0.05] pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-6"
                  />
                  <div className="bg-primary/10 text-primary relative z-10 mb-5 flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-500 ease-out group-hover:scale-110">
                    <dept.icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="relative z-10 text-base font-bold tracking-tight text-zinc-900 md:text-lg">
                    <CmsText>{dept.title}</CmsText>
                  </h3>
                  <p className="relative z-10 mt-2 text-sm leading-relaxed text-zinc-500">
                    <CmsText>{dept.description}</CmsText>
                  </p>
                  <CmsAnchor
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                      `Career interest — ${dept.title}`,
                    )}`}
                    className="text-primary relative z-10 mt-5 inline-flex items-center gap-2 text-sm font-bold"
                  >
                    <CmsText>Express interest</CmsText>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </CmsAnchor>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Footer CTA */}
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col items-center gap-6 rounded-[2rem] border border-black/5 bg-white px-6 py-10 text-center shadow-sm md:mt-14 md:px-12 md:py-12">
              <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-2xl">
                <Mail className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-zinc-900 md:text-xl">
                  <CmsText>Don&apos;t see the right fit?</CmsText>
                </h3>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-500 md:text-base">
                  <CmsText>
                    Send us your resume anyway. We keep every application on
                    file and reach out when something matches.
                  </CmsText>
                </p>
              </div>
              <CmsAnchor
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                  "Career interest — General",
                )}`}
                className="group bg-primary shadow-primary/20 hover:bg-primary-hover hover:shadow-primary/40 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:scale-105"
              >
                <CmsText>Send Your Resume</CmsText>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </CmsAnchor>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
