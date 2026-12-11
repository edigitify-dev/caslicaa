import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { CmsText } from "@/components/cms/content";
import { Reveal } from "@/components/motion/reveal";
import { StaticPageSeo } from "@/components/seo/static-page-seo";
import { createPageMetadata } from "@/lib/seo";
import { seoPages } from "@/config/seo-pages";

const loginUrl = "https://casilica.com/casix/public/login";

export const metadata: Metadata = createPageMetadata(
  seoPages.find((page) => page.path === "/innovation/casix")!,
);

export default function CasixPage() {
  return (
    <>
      <StaticPageSeo path="/innovation/casix" />
      <main className="bg-white text-zinc-950">
        <section className="relative overflow-hidden border-b border-zinc-200 bg-[linear-gradient(115deg,#fff_0%,#fff_58%,#f5f8f5_100%)] pt-28 pb-20 md:pt-36 md:pb-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <Link
              href="/innovation"
              className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-950"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              <CmsText>Innovation</CmsText>
            </Link>

            <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:items-center xl:gap-20">
              <Reveal className="relative z-10 lg:col-span-6">
                <h1 className="max-w-2xl text-6xl leading-[0.92] font-semibold tracking-[-0.065em] text-zinc-950 sm:text-7xl lg:text-[5.5rem]">
                  <CmsText>Softwares</CmsText>
                  <span className="mt-2 block font-normal text-[#17483b]">
                    <CmsText>by Casilica.</CmsText>
                  </span>
                </h1>
                <p className="mt-7 max-w-md text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
                  <CmsText>
                    Sign in to Casilica&apos;s software portal and continue to
                    your account.
                  </CmsText>
                </p>
                <div aria-hidden="true" className="mt-7 h-px w-16 bg-[#17483b]/30" />
                <a
                  href={loginUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-9 inline-flex min-h-14 items-center gap-8 rounded-full bg-[#17483b] py-2 pr-2 pl-6 text-sm font-semibold text-white transition-colors hover:bg-[#10382e]"
                >
                  <CmsText>Access the portal</CmsText>
                  <span className="flex size-10 items-center justify-center rounded-full bg-white/10 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.08} className="lg:col-span-6">
                <div className="relative mx-auto w-full max-w-[640px]">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-[2rem] bg-[#edf3ee] sm:-inset-5 sm:rounded-[2.5rem]"
                  />
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-zinc-100 shadow-[0_28px_70px_-38px_rgba(16,56,46,.42)] ring-1 ring-zinc-900/10 sm:rounded-3xl">
                    <iframe
                      title="Casilica software overview"
                      src="https://www.youtube-nocookie.com/embed/NM4XsBQVPVE?autoplay=1&mute=1&start=22&playsinline=1&rel=0"
                      className="absolute inset-0 size-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-medium text-zinc-900 transition-colors hover:text-[#17483b]"
            >
              <CmsText>Contact Casilica</CmsText>
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
