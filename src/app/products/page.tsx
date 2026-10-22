
import { CmsText, CmsAnchor, CmsImage as Image, CmsLink as Link } from "@/components/cms/content";





import type { Metadata } from "next";


import { ArrowDown, ArrowUpRight, ChevronRight } from "lucide-react";

import { ProductsCatalog } from "@/components/products/products-catalog";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Products | ${siteConfig.name}`,
  description:
    "Explore Casilica's full range of engineered dehumidification, air handling, and heat recovery equipment.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="overflow-hidden border-b border-zinc-200/80 bg-[#f5f6f2]">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-16 xl:px-20">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 pt-7 text-xs text-zinc-500 md:pt-9"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              <CmsText>Home</CmsText>
            </Link>
            <ChevronRight aria-hidden="true" className="size-3" />
            <span aria-current="page" className="text-zinc-800">
              <CmsText>Products</CmsText>
            </span>
          </nav>
          <div className="grid items-center gap-10 pt-10 pb-12 md:gap-12 md:pt-12 md:pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <p className="text-primary flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase sm:text-[11px]">
                <span aria-hidden="true" className="bg-primary h-px w-7" />
                <CmsText>The Casilica collection</CmsText>
              </p>
              <h1 className="mt-6 text-[clamp(2.75rem,4.8vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.055em] text-zinc-900">
                <CmsText>Precision air.</CmsText>
                <br />
                <span className="text-primary">
                  <CmsText>Purpose-built.</CmsText>
                </span>
              </h1>
              <p className="mt-6 max-w-md text-sm leading-7 text-zinc-600 sm:text-base">
                <CmsText>
                  From precise humidity control to efficient air handling.
                  Discover equipment engineered around your process, your space,
                  and your performance goals.
                </CmsText>
              </p>
              <CmsAnchor
                href="#catalogue"
                className="bg-primary hover:bg-primary-dark focus-visible:outline-primary mt-8 inline-flex items-center gap-6 rounded-full px-6 py-3.5 text-sm font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <CmsText>Explore the range</CmsText>
                <ArrowDown aria-hidden="true" className="size-4" />
              </CmsAnchor>
              <div className="mt-10 flex gap-8 border-t border-zinc-300/60 pt-5 sm:gap-12">
                <p className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-medium tracking-tight text-zinc-900">
                    <CmsText>
                      {String(siteConfig.products.length).padStart(2, "0")}
                    </CmsText>
                  </span>
                  <span className="text-xs text-zinc-500">
                    <CmsText>Product lines</CmsText>
                  </span>
                </p>
                <p className="flex items-baseline gap-2.5">
                  <span className="text-2xl font-medium tracking-tight text-zinc-900">
                    <CmsText>
                      {String(siteConfig.productCategories.length - 1).padStart(
                        2,
                        "0",
                      )}
                    </CmsText>
                  </span>
                  <span className="text-xs text-zinc-500">
                    <CmsText>Specialist categories</CmsText>
                  </span>
                </p>
              </div>
            </div>
            <Link
              href="/products/desiccant-dehumidifiers"
              aria-label="Explore desiccant dehumidifiers"
              className="group focus-visible:outline-primary relative isolate block aspect-[5/4] overflow-hidden rounded-2xl bg-[#e3e8e2] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Image
                src="/product/hero.png"
                alt="Casilica industrial dehumidifiers lined up outside the manufacturing facility"
                fill
                preload
                sizes="(max-width: 1023px) 100vw, 46vw"
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#152d26]/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white md:p-7">
                <div>
                  <p className="text-[10px] tracking-[0.18em] text-white/70 uppercase">
                    <CmsText>Featured technology</CmsText>
                  </p>
                  <p className="mt-2 text-xl font-medium tracking-tight">
                    <CmsText>Desiccant dehumidification</CmsText>
                  </p>
                </div>
                <span className="group-hover:text-primary-dark flex size-10 shrink-0 items-center justify-center rounded-full border border-white/40 transition-colors group-hover:bg-white">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <section
        id="catalogue"
        aria-labelledby="catalogue-heading"
        className="scroll-mt-24 bg-white py-12 md:py-16 lg:py-20"
      >
        <ProductsCatalog />
      </section>
    </>
  );
}
