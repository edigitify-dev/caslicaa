import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Quote } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { caseStudies, getCaseStudyBySlug } from "@/config/case-studies";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) return {};

  return {
    title: `${study.client} | Case Studies | ${siteConfig.name}`,
    description: study.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) notFound();

  const Icon = study.icon;
  const related = caseStudies.filter((item) => item.slug !== study.slug).slice(0, 3);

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
          <Reveal>
            <Link
              href="/case-studies"
              className="group mb-10 inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Case Studies
            </Link>
          </Reveal>

          <div className="max-w-3xl">
            <Reveal delay={0.05}>
              <span className="mb-4 block text-sm font-bold uppercase tracking-wider text-primary-light">
                {study.industry}
              </span>
            </Reveal>
            <div className="mb-6 flex items-center gap-4 sm:gap-5">
              <Reveal delay={0.1}>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-light/20 to-primary/10 text-primary-light ring-1 ring-inset ring-primary-light/20 sm:h-14 sm:w-14 lg:h-16 lg:w-16">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" strokeWidth={1.5} />
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                  {study.client}
                </h1>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                {study.title}
              </p>
            </Reveal>
          </div>

          {study.metrics && study.metrics.length > 0 && (
            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-3">
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-md"
                  >
                    <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      {metric.label}
                    </div>
                    <div className="mt-1 text-lg font-bold tracking-tight text-white">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="relative bg-white py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Main Column */}
            <div className="lg:col-span-8">
              <Reveal>
                <div className="mb-12">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      1
                    </span>
                    <h2 className="text-xl font-bold tracking-tight text-zinc-900 md:text-2xl">
                      The Challenge
                    </h2>
                  </div>
                  <p className="pl-11 text-base font-medium leading-relaxed text-zinc-600 md:text-lg">
                    {study.challenge}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mb-12">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      2
                    </span>
                    <h2 className="text-xl font-bold tracking-tight text-zinc-900 md:text-2xl">
                      The Solution
                    </h2>
                  </div>
                  <p className="pl-11 text-base font-medium leading-relaxed text-zinc-600 md:text-lg">
                    {study.solution}
                  </p>
                </div>
              </Reveal>

              {study.testimonial && (
                <Reveal delay={0.15}>
                  <div className="relative mt-4 rounded-3xl border border-black/5 bg-zinc-50 p-8 md:p-10">
                    <Quote className="h-8 w-8 text-primary/20" strokeWidth={1.5} />
                    <p className="mt-4 text-lg font-medium italic leading-relaxed text-zinc-700 md:text-xl">
                      &ldquo;{study.testimonial.quote}&rdquo;
                    </p>
                    <div className="mt-6 text-sm font-bold text-zinc-900">
                      {study.testimonial.author}
                      {study.testimonial.role && (
                        <span className="font-medium text-zinc-500"> — {study.testimonial.role}</span>
                      )}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <Reveal delay={0.15}>
                <div className="sticky top-32 rounded-3xl border border-black/5 bg-zinc-50 p-6 md:p-8">
                  {(study.location || study.year) && (
                    <div className="mb-6 grid grid-cols-2 gap-4 border-b border-black/10 pb-6">
                      {study.location && (
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                            Location
                          </div>
                          <div className="mt-1 text-sm font-bold text-zinc-900">{study.location}</div>
                        </div>
                      )}
                      {study.year && (
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                            Year
                          </div>
                          <div className="mt-1 text-sm font-bold text-zinc-900">{study.year}</div>
                        </div>
                      )}
                    </div>
                  )}

                  <h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-zinc-500">
                    Results
                  </h3>
                  <ul className="space-y-3">
                    {study.results.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm font-semibold text-zinc-800 md:text-base"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-black/10 pt-6">
                    <p className="mb-4 text-sm font-medium leading-relaxed text-zinc-500">{study.cta}</p>
                    <Link
                      href="/#contact"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover hover:shadow-primary/40"
                    >
                      Talk to an Engineer
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Related Case Studies */}
          {related.length > 0 && (
            <Reveal delay={0.2}>
              <div className="mt-20 border-t border-black/10 pt-12">
                <h3 className="mb-8 text-lg font-bold tracking-tight text-zinc-900">
                  Other Case Studies
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {related.map((item) => {
                    const RelatedIcon = item.icon;
                    return (
                      <Link
                        key={item.slug}
                        href={`/case-studies/${item.slug}`}
                        className="group flex items-start gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                          <RelatedIcon className="h-5 w-5" strokeWidth={1.75} />
                        </div>
                        <div>
                          <div className="text-sm font-bold tracking-tight text-zinc-900">
                            {item.client}
                          </div>
                          <div className="mt-1 text-xs font-medium text-zinc-500">{item.industry}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
