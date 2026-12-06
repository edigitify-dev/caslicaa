import type { Metadata } from "next";
import { ContentImage as Image } from "@/components/ui/content-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight, Quote } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { getCaseStudies, getCaseStudyBySlug } from "@/lib/data-fetchers";
import { createPageMetadata } from "@/lib/seo";
import { detailPageSchema } from "@/lib/seo-schemas";
import { JsonLd } from "@/components/seo/json-ld";

export async function generateStaticParams() {
  const caseStudies = await getCaseStudies();
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);

  if (!study) return {};

  return createPageMetadata({
    path: `/case-studies/${slug}`,
    title: `${study.title} | Case Study`,
    description: study.summary,
    image: study.image,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);

  if (!study) notFound();

  const caseStudies = await getCaseStudies();
  const related = caseStudies
    .filter((item) => item.slug !== study.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={detailPageSchema(
          `/case-studies/${slug}`,
          study.title,
          study.summary,
          { name: "Case Studies", path: "/case-studies" },
        )}
      />
      {/* Hero Header Section - Pure White Background */}
      <section className="relative border-b border-zinc-200/80 bg-white pt-28 pb-10 md:pt-36 md:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation & Back Link */}
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                <Link
                  href="/"
                  className="transition-colors hover:text-zinc-900"
                >
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <Link
                  href="/case-studies"
                  className="transition-colors hover:text-zinc-900"
                >
                  Case Studies
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <span className="text-primary line-clamp-1 font-semibold">
                  {study.client}
                </span>
              </nav>

              <Link
                href="/case-studies"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-900"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                All Case Studies
              </Link>
            </div>
          </Reveal>

          {/* Title & Client Overview */}
          <div className="max-w-4xl">
            <Reveal delay={0.1}>
              <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl lg:leading-tight">
                {study.title}
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-4 text-base leading-relaxed font-medium text-zinc-600 md:text-lg">
                {study.summary}
              </p>
            </Reveal>
          </div>

          {/* Key Metrics Highlight Bar */}
          {study.metrics && study.metrics.length > 0 && (
            <Reveal delay={0.2}>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5"
                  >
                    <span className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                      {metric.label}
                    </span>
                    <span className="mt-1 block text-lg font-bold text-emerald-950 text-zinc-900 sm:text-xl">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Featured Image Showcase Banner */}
      <section className="bg-white pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal delay={0.25}>
            <div className="relative h-[300px] w-full overflow-hidden rounded-3xl bg-zinc-950 shadow-md sm:h-[420px]">
              <Image
                src={study.image}
                alt={study.title}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="object-cover object-center brightness-95"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Editorial Content Section - Pure White Background */}
      <section className="relative bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Editorial Content Column */}
            <div className="space-y-12 lg:col-span-8">
              {/* The Challenge */}
              <Reveal>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-primary h-7 w-1 rounded-full" />
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                      The Moisture Challenge
                    </h2>
                  </div>
                  <p className="text-base leading-relaxed font-normal text-zinc-700 md:text-lg">
                    {study.challenge}
                  </p>

                  {study.keyIssues && study.keyIssues.length > 0 && (
                    <div className="mt-6 space-y-3">
                      <span className="block text-xs font-bold tracking-wider text-zinc-400 uppercase">
                        Primary Vulnerabilities Identified:
                      </span>
                      <div className="divide-y divide-zinc-100">
                        {study.keyIssues.map((issue, idx) => (
                          <div key={idx} className="py-3 first:pt-0 last:pb-0">
                            <span className="text-sm leading-snug font-semibold text-zinc-800">
                              {issue}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>

              <hr className="border-zinc-200/80" />

              {/* Casilica Solution */}
              <Reveal delay={0.1}>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-primary h-7 w-1 rounded-full" />
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                      Casilica Engineered Solution
                    </h2>
                  </div>
                  <p className="text-base leading-relaxed font-normal text-zinc-700 md:text-lg">
                    {study.solution}
                  </p>

                  {study.solutionDetails &&
                    study.solutionDetails.length > 0 && (
                      <div className="mt-6 space-y-3">
                        <span className="block text-xs font-bold tracking-wider text-zinc-400 uppercase">
                          System Configuration & Implementation Highlights:
                        </span>
                        <div className="space-y-2.5">
                          {study.solutionDetails.map((detail, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-3.5 text-sm font-medium text-zinc-800"
                            >
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              </Reveal>

              <hr className="border-zinc-200/80" />

              {/* Results & Key Outcomes */}
              <Reveal delay={0.15}>
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="bg-primary h-7 w-1 rounded-full" />
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                      Quantifiable Results & Client Benefits
                    </h2>
                  </div>

                  <div className="divide-y divide-zinc-100">
                    {study.results.map((result, idx) => (
                      <div key={idx} className="py-4 first:pt-0 last:pb-0">
                        <p className="text-base leading-relaxed font-semibold text-zinc-800">
                          {result}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Testimonial Callout if present */}
              {study.testimonial && (
                <Reveal delay={0.2}>
                  <div className="border-primary rounded-2xl border-l-4 bg-zinc-50 p-6 md:p-8">
                    <Quote className="text-primary h-7 w-7" />
                    <p className="mt-3 text-base leading-relaxed font-medium text-zinc-800 italic md:text-lg">
                      &ldquo;{study.testimonial.quote}&rdquo;
                    </p>
                    <div className="mt-4 text-xs font-bold tracking-wider text-zinc-900 uppercase">
                      {study.testimonial.author}
                      {study.testimonial.role && (
                        <span className="font-semibold text-zinc-500">
                          {" "}
                          — {study.testimonial.role}
                        </span>
                      )}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Right Sidebar Editorial Column */}
            <div className="space-y-8 lg:col-span-4">
              <Reveal delay={0.1}>
                <div className="space-y-8 lg:sticky lg:top-28">
                  {/* engineer Consultation Card */}
                  <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 md:p-8">
                    <h3 className="text-lg leading-snug font-bold text-zinc-900">
                      Need a similar moisture solution for your facility?
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed font-medium text-zinc-600 sm:text-sm">
                      {study.cta}
                    </p>

                    <div className="mt-6">
                      <Link
                        href="/contact"
                        className="group bg-primary hover:bg-primary-hover inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm transition-all"
                      >
                        Talk to our expert
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Summary Results Checklist */}
                  <div className="space-y-4 border-t border-zinc-200 pt-6">
                    <h4 className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
                      Verified Client Outcomes
                    </h4>
                    <ul className="space-y-3">
                      {study.results.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs font-semibold text-zinc-800 sm:text-sm"
                        >
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Related Case Studies */}
                  {related.length > 0 && (
                    <div className="space-y-4 border-t border-zinc-200 pt-6">
                      <h4 className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
                        Other Industry Case Studies
                      </h4>
                      <div className="space-y-2.5">
                        {related.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/case-studies/${item.slug}`}
                            className="group hover:border-primary/30 hover:bg-primary/5 hover:text-primary flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/70 p-3 text-xs font-semibold text-zinc-800 transition-all"
                          >
                            <span className="line-clamp-1">{item.client}</span>
                            <ChevronRight className="group-hover:text-primary h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
