import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Briefcase, CheckCircle2, Clock, MapPin } from "lucide-react";

import { ApplicationForm } from "@/components/careers/application-form";
import { Reveal } from "@/components/motion/reveal";
import { getJobs, getJobBySlug } from "@/lib/data-fetchers";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  const jobOpenings = await getJobs();
  return jobOpenings.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) return {};

  return {
    title: `${job.title} | Careers | ${siteConfig.name}`,
    description: job.summary,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) notFound();

  const jobOpenings = await getJobs();
  const related = jobOpenings.filter((item) => item.slug !== job.slug).slice(0, 3);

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
          <Reveal>
            <Link
              href="/careers"
              className="group mb-10 inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Careers
            </Link>
          </Reveal>

          <div className="max-w-3xl">
            <Reveal delay={0.05}>
              <span className="mb-4 block text-sm font-bold uppercase tracking-wider text-primary-light">
                {job.department}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                {job.title}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                {job.summary}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-300">
                  <MapPin className="h-4 w-4 text-primary-light" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-300">
                  <Clock className="h-4 w-4 text-primary-light" />
                  {job.type}
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-300">
                  <Briefcase className="h-4 w-4 text-primary-light" />
                  {job.department}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative bg-white py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Main Column */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="mb-12">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      1
                    </span>
                    <h2 className="text-xl font-bold tracking-tight text-zinc-900 md:text-2xl">
                      Responsibilities
                    </h2>
                  </div>
                  <ul className="space-y-3 pl-11">
                    {job.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-base font-medium leading-relaxed text-zinc-600">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      2
                    </span>
                    <h2 className="text-xl font-bold tracking-tight text-zinc-900 md:text-2xl">
                      What We&apos;re Looking For
                    </h2>
                  </div>
                  <ul className="space-y-3 pl-11">
                    {job.requirements.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-base font-medium leading-relaxed text-zinc-600">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Sidebar: Apply */}
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="rounded-3xl border border-black/5 bg-zinc-50 p-6 md:p-8 lg:sticky lg:top-32">
                  <h3 className="mb-1 text-lg font-bold tracking-tight text-zinc-900">
                    Apply for this role
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-zinc-500">
                    Fill this in and attach your resume. We review every application.
                  </p>
                  <ApplicationForm jobSlug={job.slug} jobTitle={job.title} />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Other Roles */}
          {related.length > 0 && (
            <Reveal delay={0.2}>
              <div className="mt-20 border-t border-black/10 pt-12">
                <h3 className="mb-8 text-lg font-bold tracking-tight text-zinc-900">
                  Other Open Roles
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/careers/${item.slug}`}
                      className="group flex flex-col rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary/70">
                        {item.department}
                      </span>
                      <span className="mt-1 text-sm font-bold tracking-tight text-zinc-900">
                        {item.title}
                      </span>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                        View role
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
