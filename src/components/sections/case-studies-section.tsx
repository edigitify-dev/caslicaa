"use client";




import { CmsText, CmsLink as Link } from "@/components/cms/content";
import React from "react";
import { ContentImage as Image } from "@/components/ui/content-image";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { caseStudies } from "@/config/case-studies";

function getCleanTitle(title: string): string {
  if (title.includes(":")) {
    return title.split(":")[0].trim();
  }
  return (
    title
      .replace(
        /\s*(?:Moisture Control Solutions|Humidity Control & Bonding Optimization|Dehumidification & Frost Elimination|Humidity & Moisture Preservation|Environmental Control & Packaging Seal Preservation|Corrosion Control|RH Control|Drying & Caking Prevention|Environmental Control|Dehumidification)\s*$/i,
        "",
      )
      .trim() || title
  );
}

export function CaseStudiesSection() {
  const featured = caseStudies.slice(0, 3);

  return (
    <section
      id="case-studies"
      className="relative border-t py-16 md:py-24"
      style={{
        background: "var(--crystal-50)",
        borderColor: "var(--crystal-200)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
            <CmsText>Real Dehumidification Installations</CmsText>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-zinc-600">
            <CmsText>
              Site-engineered desiccant solutions delivering verifiable RH
              parameters and maximized operational yield.
            </CmsText>
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((study, index) => {
            const cleanTitle = getCleanTitle(study.title);
            return (
              <Reveal key={study.slug} delay={index * 0.08}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl sm:p-6"
                >
                  <div>
                    {/* Image Showcase */}
                    <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-100">
                      <Image
                        src={study.image}
                        alt={study.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="text-base font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-primary sm:text-lg">
                      <CmsText>{cleanTitle}</CmsText>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-500 sm:text-sm">
                      <CmsText>{study.summary}</CmsText>
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs font-semibold text-zinc-900 transition-colors group-hover:text-primary">
                    <span>
                      <CmsText>Read Case Study</CmsText>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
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
