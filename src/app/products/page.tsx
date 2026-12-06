import { StaticPageSeo } from "@/components/seo/static-page-seo";
import { createPageMetadata } from "@/lib/seo";
import { seoPages } from "@/config/seo-pages";
import {
  CmsText,
  CmsAnchor,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";

import type { Metadata } from "next";

import { ArrowDown, ArrowUpRight, ChevronRight } from "lucide-react";

import { ProductsCatalog } from "@/components/products/products-catalog";
import { CtaSection } from "@/components/sections/cta-section";
import { getPublicProducts } from "@/lib/products";

export const metadata: Metadata = createPageMetadata(
  seoPages.find((page) => page.path === "/products")!,
);

// Faint engineering-paper grid, faded out toward the edges.
const gridBackground = {
  backgroundImage:
    "linear-gradient(to right, rgb(21 45 38 / 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgb(21 45 38 / 0.055) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
  maskImage:
    "radial-gradient(ellipse 80% 90% at 70% 40%, black 30%, transparent 85%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 80% 90% at 70% 40%, black 30%, transparent 85%)",
} as const;

export default async function ProductsPage() {
  const products = await getPublicProducts();
  const featured =
    products.find((product) => product.slug === "desiccant-dehumidifiers") ??
    products[0];
  const productLines = String(products.length).padStart(2, "0");
  const categories = String(
    new Set(products.map((product) => product.category)).size,
  ).padStart(2, "0");

  return (
    <>
      <StaticPageSeo path="/products" />
      <section className="relative isolate overflow-hidden border-b border-zinc-200/80 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={gridBackground}
        />
        <div
          aria-hidden="true"
          className="bg-primary/10 pointer-events-none absolute -top-40 -right-40 -z-10 size-[520px] rounded-full blur-3xl"
        />

        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-16 xl:px-20">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 pt-[calc(var(--site-header-height)+1.75rem)] text-xs text-zinc-500 md:pt-[calc(var(--site-header-height)+2.25rem)]"
          >
            <Link
              href="/"
              className="hover:text-primary rounded transition-colors"
            >
              <CmsText>Home</CmsText>
            </Link>
            <ChevronRight aria-hidden="true" className="size-3 text-zinc-400" />
            <span aria-current="page" className="font-medium text-zinc-800">
              <CmsText>Products</CmsText>
            </span>
          </nav>

          <div className="grid items-center gap-12 pt-10 pb-14 md:pt-14 md:pb-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 xl:gap-24">
            <div>
              <h1 className="mt-7 text-[clamp(3rem,5.4vw,5.25rem)] leading-[1.02] font-medium tracking-[-0.06em] text-balance text-zinc-900">
                <CmsText>Precision air.</CmsText>
                <br />
                <CmsText>Purpose-built.</CmsText>
              </h1>

              <p className="mt-7 max-w-[34rem] text-base leading-8 text-zinc-600 sm:text-lg">
                <CmsText>
                  From precise humidity control to efficient air handling.
                  Discover equipment engineered around your process, your space,
                  and your performance goals.
                </CmsText>
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <CmsAnchor
                  href="#catalogue"
                  className="bg-primary hover:bg-primary-dark focus-visible:outline-primary group inline-flex items-center gap-4 rounded-full py-3.5 pr-3.5 pl-7 text-sm font-medium text-white shadow-[0_10px_30px_-12px] shadow-[#152d26]/60 transition-all hover:shadow-[0_14px_34px_-12px] focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <CmsText>Explore the range</CmsText>
                  <span className="flex size-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 motion-safe:group-hover:translate-y-0.5">
                    <ArrowDown aria-hidden="true" className="size-4" />
                  </span>
                </CmsAnchor>
                <Link
                  href={
                    featured
                      ? `/products/${featured.slug}`
                      : "/products#catalogue"
                  }
                  className="hover:text-primary focus-visible:outline-primary rounded text-sm font-medium text-zinc-800 underline decoration-zinc-300 underline-offset-[6px] transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {featured ? featured.title : "Explore products"}
                </Link>
              </div>

              <dl className="mt-12 grid max-w-md grid-cols-2 divide-x divide-zinc-300/70 border-t border-zinc-300/70 pt-6">
                <div className="pr-6">
                  <dd className="text-4xl font-medium tracking-[-0.04em] text-zinc-900 tabular-nums">
                    {productLines}
                  </dd>
                  <dt className="mt-1 text-xs text-zinc-500">
                    <CmsText>Product lines</CmsText>
                  </dt>
                </div>
                <div className="pl-6">
                  <dd className="text-4xl font-medium tracking-[-0.04em] text-zinc-900 tabular-nums">
                    {categories}
                  </dd>
                  <dt className="mt-1 text-xs text-zinc-500">
                    <CmsText>Specialist categories</CmsText>
                  </dt>
                </div>
              </dl>
            </div>

            <div className="relative">
              {/* Offset frame behind the image for depth */}
              <div
                aria-hidden="true"
                className="border-primary/20 absolute -right-3 -bottom-3 hidden size-full rounded-[28px] border sm:block"
              />
              <Link
                href={
                  featured
                    ? `/products/${featured.slug}`
                    : "/products#catalogue"
                }
                aria-label={
                  featured ? `Explore ${featured.title}` : "Explore products"
                }
                className="group focus-visible:outline-primary relative isolate block aspect-[5/4] overflow-hidden rounded-[28px] bg-[#e3e8e2] shadow-[0_30px_60px_-30px] shadow-[#152d26]/50 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <Image
                  src="/product/hero.png"
                  alt="Casilica industrial dehumidifiers lined up outside the manufacturing facility"
                  fill
                  preload
                  sizes="(max-width: 1023px) 100vw, 46vw"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#152d26]/70 via-transparent to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
                  <div>
                    <p className="text-xs text-white/70">
                      <CmsText>Featured technology</CmsText>
                    </p>
                    <p className="mt-1 text-lg font-medium tracking-tight sm:text-xl">
                      {featured ? featured.title : "Our product range"}
                    </p>
                  </div>
                  <span className="group-hover:text-primary-dark flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-zinc-900 transition-colors">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="catalogue"
        aria-labelledby="catalogue-heading"
        className="relative isolate scroll-mt-24 overflow-hidden bg-white py-14 md:py-16 lg:py-20"
      >
        {/* Soft silver glow + glass shard, top-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px]"
          style={{
            background:
              "radial-gradient(ellipse 55% 100% at 100% 0%, rgba(214,226,221,0.6), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 -z-10 hidden h-[320px] w-[40%] opacity-70 lg:block"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0) 0%, rgba(205,221,214,0.55) 100%)",
            clipPath: "polygon(30% 0, 100% 0, 100% 75%)",
          }}
        />
        <ProductsCatalog />
      </section>

      {/* CTA */}
      <CtaSection />
    </>
  );
}
