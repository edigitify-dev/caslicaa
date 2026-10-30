import { CmsText, CmsImage as Image } from "@/components/cms/content";

import type { Metadata } from "next";

import { GalleryFeatured } from "@/components/gallery/featured-banner";
import { GalleryView } from "@/components/gallery/gallery-view";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Gallery | ${siteConfig.name}`,
  description:
    "Browse photos of Casilica's manufacturing plants, dehumidification systems and the industries we serve across pharmaceuticals, lithium battery, food processing and more.",
};

// Hero photo on the right — swap this path for any building / plant exterior.
const HERO_IMAGE = "/new/factory.png";

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-zinc-200 pt-28 pb-12 md:pt-36 md:pb-16"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, var(--crystal-50) 100%)",
        }}
      >
        {/* Decorative arcs */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[50%] lg:block"
        >
          <div className="absolute -top-28 right-40 h-[440px] w-[440px] rounded-full border border-zinc-300/60" />
          <div className="absolute -top-16 right-16 h-[480px] w-[480px] rounded-full border border-zinc-300/40" />
        </div>

        {/* Photo — fades in from the left */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[34%] lg:block"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 45%)",
            maskImage: "linear-gradient(to right, transparent, black 45%)",
          }}
        >
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            priority
            sizes="34vw"
            className="object-cover object-left"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Reveal>
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
              {/* <span className="h-px w-8 bg-[#24493d]" /> */}
              <CmsText>Gallery</CmsText>
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <Reveal delay={0.05} className="lg:col-span-5">
              <h1 className="text-4xl leading-[1.08] font-medium tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.4rem]">
                <CmsText>Our systems power the industries that build</CmsText>{" "}
                <span className="text-[#24493d]">
                  <CmsText>a healthier tomorrow.</CmsText>
                </span>
              </h1>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Filters + photo grid + lightbox */}
      <GalleryView />

      {/* Featured product banner */}
      <GalleryFeatured />
    </div>
  );
}
