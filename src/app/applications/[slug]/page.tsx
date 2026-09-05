import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  PhoneCall,
  Gauge,
  Sliders,
  Layers,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import {
  applications,
  getApplicationBySlug,
  getAllSubApplicationSlugs,
} from "@/config/applications";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  const rootSlugs = applications.map((app) => ({ slug: app.slug }));
  const subSlugs = getAllSubApplicationSlugs().map((slug) => ({ slug }));
  return [...rootSlugs, ...subSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const application = getApplicationBySlug(slug);

  if (!application) return {};

  return {
    title: `${application.title} | ${siteConfig.name}`,
    description: application.summary,
  };
}

export default async function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const application = getApplicationBySlug(slug);

  if (!application) notFound();

  const Icon = application.icon;
  const heroImg = application.heroImage || "/banner/banner1.png";
  const effects = application.effectsOfUncontrolledHumidity || [];
  const recommendedProducts = application.recommendedProducts || [];

  // Related applications in same sector or overall
  const relatedApps = applications
    .filter((app) => app.slug !== application.slug)
    .slice(0, 4);

  return (
    <>
      {/* 1. Hero Banner with Image Background */}
      <section className="relative min-h-[440px] overflow-hidden bg-zinc-950 pb-16 pt-28 text-white md:min-h-[500px] md:pb-24 md:pt-36">
        {/* Hero Background Image with Neutral Dark Overlay (No Green Gradients) */}
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImg}
            alt={application.title}
            fill
            priority
            className="object-cover object-center brightness-90 filter transition-all duration-700 hover:scale-105"
          />
          {/* Neutral Scrim Overlays for Text Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-zinc-950/40" />
          <div className="absolute inset-0 bg-zinc-950/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <Reveal>
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-300 md:text-sm">
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />
              <Link
                href="/applications"
                className="transition-colors hover:text-white"
              >
                Applications
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-zinc-500" />
              <span className="font-semibold text-white line-clamp-1">
                {application.title}
              </span>
            </nav>
          </Reveal>

          {/* Back Link */}
          <Reveal delay={0.05}>
            <div className="mb-4 flex items-center justify-between">
              <Link
                href="/applications"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                All Applications
              </Link>
            </div>
          </Reveal>

          {/* Hero Main Heading & Summary */}
          <div className="max-w-4xl">
            <Reveal delay={0.1}>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
                {application.title}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 text-base font-medium text-zinc-200 md:text-lg lg:text-xl leading-relaxed">
                {application.summary}
              </p>
            </Reveal>

            {/* Quick Action Buttons */}
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary-hover"
                >
                  <PhoneCall className="h-4 w-4" />
                  Talk to an Airgineer
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="#casilica-solution"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  Explore Solution
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Main Content Editorial Layout */}
      <section className="relative bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Main Editorial Column */}
            <div className="space-y-12 lg:col-span-8">
              {/* Overview & Moisture Impact */}
              <Reveal>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="h-7 w-1 bg-primary rounded-full" />
                    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                      Overview & Moisture Impact
                    </h2>
                  </div>
                  <p className="text-base md:text-lg leading-relaxed text-zinc-700 font-normal">
                    {application.whyItHappens}
                  </p>
                </div>
              </Reveal>

              <hr className="border-zinc-200/80" />

              {/* Effects of Uncontrolled Humidity */}
              {effects.length > 0 && (
                <Reveal delay={0.05}>
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <span className="h-7 w-1 bg-primary rounded-full" />
                      <h3 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                        Effects of Uncontrolled Humidity
                      </h3>
                    </div>
                    <p className="text-sm font-medium text-zinc-500">
                      When relative humidity is left unmonitored during {application.title.toLowerCase()} operations, key risks arise:
                    </p>

                    <div className="divide-y divide-zinc-100">
                      {effects.map((effect, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary font-mono">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <p className="text-base text-zinc-800 leading-relaxed font-semibold pt-0.5">
                            {effect}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {/* Causes of Uncontrolled Humidity */}
              {application.causesOfUncontrolledHumidity && (
                <>
                  <hr className="border-zinc-200/80" />
                  <Reveal delay={0.1}>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="h-7 w-1 bg-primary rounded-full" />
                        <h3 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                          Causes of Uncontrolled Humidity
                        </h3>
                      </div>
                      <p className="text-base md:text-lg leading-relaxed text-zinc-700 font-normal">
                        {application.causesOfUncontrolledHumidity}
                      </p>
                    </div>
                  </Reveal>
                </>
              )}

              {/* General Recommendation Specification Box */}
              {application.generalRecommendation && (
                <Reveal delay={0.15}>
                  <div className="my-8 rounded-r-2xl border-l-4 border-primary bg-zinc-50 p-6 md:p-8">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                      <Gauge className="h-4 w-4" />
                      Target Specification
                    </div>
                    <h4 className="mt-2 text-xl font-bold text-zinc-900">
                      General Recommendation
                    </h4>
                    <p className="mt-3 text-base md:text-lg font-medium text-zinc-800 leading-relaxed">
                      {application.generalRecommendation}
                    </p>
                  </div>
                </Reveal>
              )}

              <hr className="border-zinc-200/80" />

              {/* Casilica Solution */}
              <Reveal delay={0.2}>
                <div id="casilica-solution" className="scroll-mt-28 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="h-7 w-1 bg-primary rounded-full" />
                    <h3 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                      Casilica Dehumidification Solution
                    </h3>
                  </div>
                  <p className="text-base md:text-lg leading-relaxed text-zinc-700 font-normal">
                    {application.howWeAddressIt}
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Sidebar Editorial Column */}
            <div className="space-y-10 lg:col-span-4">
              <Reveal delay={0.1}>
                <div className="sticky top-28 space-y-8">
                  {/* Airgineer Consultation Box */}
                  <div className="rounded-2xl bg-primary-dark p-6 md:p-8 text-white shadow-xl">
                    <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-primary-light">
                      <Sliders className="h-3.5 w-3.5" />
                      Airgineering Support
                    </div>
                    <h4 className="text-lg font-extrabold text-white sm:text-xl leading-snug">
                      Need help selecting the right dehumidification system?
                    </h4>
                    <p className="mt-3 text-xs font-medium leading-relaxed text-emerald-100 sm:text-sm">
                      {application.cta}
                    </p>

                    <div className="mt-6">
                      <Link
                        href="/contact"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-light px-5 py-3 text-sm font-bold text-slate-950 shadow-md transition-all hover:bg-white"
                      >
                        Talk to an Airgineer
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Where This Shows Up */}
                  <div className="space-y-4 border-t border-zinc-200 pt-6">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
                      <Layers className="h-3.5 w-3.5" />
                      Where This Shows Up
                    </h4>
                    <ul className="space-y-3">
                      {application.whereItShowsUp.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm font-semibold text-zinc-800"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Related Applications */}
                  <div className="space-y-4 border-t border-zinc-200 pt-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Related Sector Applications
                    </h4>
                    <div className="space-y-2">
                      {relatedApps.map((rel) => {
                        const RelIcon = rel.icon;
                        return (
                          <Link
                            key={rel.slug}
                            href={`/applications/${rel.slug}`}
                            className="group flex items-center justify-between py-2 text-sm font-semibold text-zinc-800 transition-colors hover:text-primary"
                          >
                            <div className="flex items-center gap-2.5">
                              <RelIcon className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-primary" />
                              <span className="line-clamp-1">{rel.title}</span>
                            </div>
                            <ChevronRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Recommended Products Section (Editorial Grid) */}
      {recommendedProducts.length > 0 && (
        <section className="border-t border-zinc-200 bg-zinc-50/60 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-12">
                <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-primary">
                  Casilica Equipment Lineup
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
                  Recommended Products For This Application
                </h2>
                <p className="mt-2 max-w-2xl text-sm font-medium text-zinc-600 sm:text-base">
                  Heavy-duty desiccant dehumidifiers and air handling systems configured for precision relative humidity control.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {recommendedProducts.map((prod, idx) => (
                <Reveal key={prod.title} delay={idx * 0.08}>
                  <div className="group flex h-full flex-col overflow-hidden bg-white p-6 rounded-2xl border border-zinc-200/80 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                    <div className="relative h-48 w-full overflow-hidden rounded-xl bg-zinc-100/90 border border-zinc-200/60 mb-5">
                      <Image
                        src={prod.image}
                        alt={prod.title}
                        fill
                        className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="text-base font-bold text-zinc-900 group-hover:text-primary transition-colors">
                      {prod.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      {prod.description}
                    </p>
                    <div className="mt-6 pt-4 border-t border-zinc-100">
                      <Link
                        href={prod.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-all hover:gap-2"
                      >
                        View Specifications
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Bottom Contact Banner */}
      <section className="relative overflow-hidden bg-primary-dark py-16 text-white md:py-20">
        <div className="pointer-events-none absolute inset-0 opacity-15">
          <div className="absolute inset-0 bg-[radial-gradient(#32b699_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Require Custom RH Control Parameters For Your Facility?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium text-emerald-100 sm:text-base">
              Get in touch with Casilica design engineers to calculate exact air volume, moisture load, and rotor specifications for {application.title}.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary-light px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl transition-all hover:bg-white"
              >
                Contact Application Engineer
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                Explore Product Range
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
