"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Sliders } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { caseStudies } from "@/config/case-studies";

export function CaseStudiesSection() {
  const featured = caseStudies.slice(0, 3);

  return (
    <section id="case-studies" className="relative bg-white py-20 md:py-28 border-t border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary mb-3">
            <Sliders className="h-3.5 w-3.5" />
            Verified Case Studies
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
            Real Dehumidification Installations
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-600 sm:text-lg">
            Site-engineered desiccant solutions delivering verifiable RH parameters, reduced scrap, and maximized operational yield.
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((study, index) => {
            const IconComp = study.icon;
            return (
              <Reveal key={study.slug} delay={index * 0.08}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl"
                >
                  <div>
                    {/* Card Image Showcase Header - CLEAN WITHOUT CAPSULES */}
                    <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-950">
                      <Image
                        src={study.image}
                        alt={study.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Metadata Header */}
                    <div className="mb-1 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400">
                      <span>{study.client}</span>
                      {study.location && (
                        <span className="font-semibold text-zinc-400">
                          {study.location}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1 text-lg font-bold leading-snug tracking-tight text-zinc-900 transition-colors group-hover:text-primary">
                      {study.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      {study.summary}
                    </p>
                  </div>

                  <div>
                    {study.metrics?.[0] && (
                      <div className="mt-5 rounded-xl border border-zinc-100 bg-zinc-50/80 p-3.5">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          {study.metrics[0].label}
                        </span>
                        <span className="mt-0.5 block text-xs font-bold text-emerald-950 sm:text-sm">
                          {study.metrics[0].value}
                        </span>
                      </div>
                    )}

                    <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs font-bold text-primary">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                        Read Case Study
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3 text-sm font-bold text-zinc-900 shadow-2xs transition-all hover:border-primary hover:text-primary"
          >
            Explore All 14 Case Studies
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
