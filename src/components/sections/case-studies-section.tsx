"use client";




import { CmsText, CmsLink as Link } from "@/components/cms/content";
import React from "react";
import { ContentImage as Image } from "@/components/ui/content-image";
import { ArrowUpRight, CheckCircle2, Sliders } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { caseStudies } from "@/config/case-studies";

export function CaseStudiesSection() {
  const featured = caseStudies.slice(0, 3);

  return (
    <section
      id="case-studies"
      className="relative border-t py-20 md:py-28"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, var(--crystal-50) 60%, #ffffff 100%)",
        borderColor: "var(--crystal-200)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
            <CmsText>Real Dehumidification Installations</CmsText>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-600 sm:text-lg">
            <CmsText>
              Site-engineered desiccant solutions delivering verifiable RH
              parameters, reduced scrap, and maximized operational yield.
            </CmsText>
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((study, index) => {
            const IconComp = study.icon;
            return (
              <Reveal key={study.slug} delay={index * 0.08}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group hover:border-primary/40 relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-6"
                  style={{
                    background:
                      "linear-gradient(145deg, #ffffff 60%, var(--crystal-50) 100%)",
                    borderColor: "var(--crystal-200)",
                  }}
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
                    <div className="mb-1 flex items-center justify-between text-xs font-bold tracking-wider text-zinc-400 uppercase">
                      <span>
                        <CmsText>{study.client}</CmsText>
                      </span>
                      {study.location && (
                        <span className="font-semibold text-zinc-400">
                          <CmsText>{study.location}</CmsText>
                        </span>
                      )}
                    </div>

                    <h3 className="group-hover:text-primary mt-1 text-lg leading-snug font-bold tracking-tight text-zinc-900 transition-colors">
                      <CmsText>{study.title}</CmsText>
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      <CmsText>{study.summary}</CmsText>
                    </p>
                  </div>

                  <div>
                    {study.metrics?.[0] && (
                      <div
                        className="mt-5 rounded-xl border p-3.5"
                        style={{
                          borderColor: "var(--crystal-200)",
                          background: "var(--crystal-50)",
                        }}
                      >
                        <span className="block text-[10px] font-bold tracking-wider text-zinc-400 uppercase">
                          <CmsText>{study.metrics[0].label}</CmsText>
                        </span>
                        <span className="mt-0.5 block text-xs font-bold text-emerald-950 sm:text-sm">
                          <CmsText>{study.metrics[0].value}</CmsText>
                        </span>
                      </div>
                    )}

                    <div
                      className="text-primary mt-5 flex items-center justify-between border-t pt-4 text-xs font-bold"
                      style={{ borderColor: "var(--crystal-200)" }}
                    >
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="text-primary h-3.5 w-3.5" />
                        <CmsText>Read Case Study</CmsText>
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
            className="group hover:border-primary hover:text-primary inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3 text-sm font-bold text-zinc-900 shadow-2xs transition-all"
          >
            <CmsText>Explore All 14 Case Studies</CmsText>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
