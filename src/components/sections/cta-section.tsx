import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";

import { ArrowUpRight } from "lucide-react";

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="border-crystal-200 bg-crystal-50 border-t px-5 py-14 sm:px-6 md:px-12 md:py-20 lg:px-24"
    >
      <div className="relative mx-auto max-w-[1608px] overflow-hidden rounded-3xl bg-[#102c26] shadow-[0_24px_70px_-30px_rgba(16,44,38,0.35)] md:min-h-[460px] md:rounded-[2rem]">
        {/* The studio product image fades into the copy's green surface. */}
        <div className="absolute inset-x-0 top-0 aspect-3/2 lg:inset-y-0 lg:left-auto lg:aspect-auto lg:h-full lg:w-[62%]">
          <Image
            src="/product/cta-dehumidifier-ai-v1.webp"
            alt="Casilica CCD-60 industrial dehumidifier in a green studio setting"
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#102c26]/5 to-[#102c26] lg:bg-linear-to-r lg:from-[#102c26] lg:via-[#102c26]/10 lg:to-transparent" />
        </div>

        <div className="relative flex min-h-[460px] flex-col items-start px-7 pt-[62%] pb-9 sm:px-10 lg:w-[62%] lg:justify-center lg:px-16 lg:py-16">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold tracking-[0.24em] text-[#b8d4c9] uppercase sm:text-[11px]">
            <span aria-hidden="true" className="h-px w-7 bg-[#b8d4c9]/60" />
            <CmsText>Your next project</CmsText>
          </p>

          <h2
            id="cta-heading"
            className="text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.05em] text-white"
          >
            <CmsText>Better air.</CmsText>
            <br />
            <span className="text-[#b8d4c9]">
              <CmsText>Built around you.</CmsText>
            </span>
          </h2>

          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70 sm:max-w-sm sm:text-base">
            <CmsText>
              Your humidity challenge. Our engineering expertise.
            </CmsText>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5 md:mt-9">
            <Link
              href="/contact"
              className="group inline-flex min-h-14 items-center gap-5 rounded-full bg-white py-2 pr-2 pl-6 text-sm font-semibold text-[#102c26] transition-colors hover:bg-[#e2eee7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <CmsText>Explore the selection tool</CmsText>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102c26] text-white">
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                  strokeWidth={1.5}
                />
              </span>
            </Link>
            <Link
              href="https://casilica.com/casix/public/login"
              className="inline-flex min-h-11 items-center gap-2 border-b border-white/25 text-xs font-medium text-white/80 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <CmsText>Talk to an engineer</CmsText>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
