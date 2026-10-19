"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

import { ContentImage as Image } from "@/components/ui/content-image";
import { EnquiryModal } from "@/components/products/enquiry-modal";
import {
  isProductCutout,
  ProductGallery,
} from "@/components/products/product-gallery";
import type { ProductDetail } from "@/config/products";

const container = "mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-16 xl:px-20";
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export function ProductDetailView({
  product,
  relatedProducts,
}: {
  product: ProductDetail;
  relatedProducts: ProductDetail[];
}) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const hasApplications = product.applications.length > 0;
  const sections = [
    { label: "Overview", id: "overview" },
    { label: "Specifications", id: "specifications" },
    ...(hasApplications ? [{ label: "Applications", id: "applications" }] : []),
    { label: "Related equipment", id: "related-equipment" },
  ];
  const gallery = product.gallery.length
    ? product.gallery
    : [
        {
          url: product.mainImage,
          alt: product.title,
          caption: product.modelSeries,
        },
      ];

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <section className="border-b border-zinc-200 bg-[#f6f7f3]">
        <div className={container}>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-7 md:pt-9">
            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-zinc-500"
            >
              <Link href="/" className={`hover:text-primary ${focus}`}>
                Home
              </Link>
              <ChevronRight
                aria-hidden="true"
                className="size-3 shrink-0 text-zinc-400"
              />
              <Link href="/products" className={`hover:text-primary ${focus}`}>
                Products
              </Link>
              <ChevronRight
                aria-hidden="true"
                className="size-3 shrink-0 text-zinc-400"
              />
              <span
                aria-current="page"
                className="max-w-[65vw] text-zinc-700 sm:max-w-none"
              >
                {product.title}
              </span>
            </nav>
            <Link
              href="/products"
              className={`hover:text-primary hidden min-h-9 items-center gap-2 text-xs text-zinc-500 transition-colors sm:inline-flex ${focus}`}
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              All products
            </Link>
          </div>
          <div className="grid items-start gap-9 pt-8 pb-12 md:gap-12 md:pt-10 md:pb-16 lg:grid-cols-[1.12fr_1fr] lg:gap-12 xl:gap-20">
            <div className="order-2 min-w-0 lg:order-1">
              <ProductGallery images={gallery} title={product.title} />
            </div>
            <div className="order-1 min-w-0 lg:order-2 lg:pt-2">
              <p className="text-primary text-[10px] font-medium tracking-[0.17em] uppercase sm:text-[11px]">
                {product.category}
              </p>
              <h1 className="mt-5 text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.08] text-balance">
                {product.title}
              </h1>
              <p className="mt-4 text-sm text-zinc-500">
                {product.modelSeries}
              </p>
              <p className="mt-6 max-w-lg text-base leading-7 text-zinc-600 lg:text-lg lg:leading-8">
                {product.subtitle}
              </p>
              <p className="border-primary/35 text-primary-dark mt-5 border-l-2 pl-3 text-sm leading-6">
                {product.dewPointRating}
              </p>
              <dl className="mt-7 grid grid-cols-2 gap-5 border-y border-zinc-300/60 py-5 lg:mt-8 lg:py-6">
                {product.specifications.slice(0, 2).map((spec) => (
                  <div key={spec.label} className="min-w-0">
                    <dt className="text-xs leading-5 text-zinc-500">
                      {spec.label}
                    </dt>
                    <dd className="mt-2 text-base leading-6 font-medium text-zinc-800">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-8">
                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className={`bg-primary hover:bg-primary-dark inline-flex min-h-13 items-center justify-center gap-7 px-6 py-4 text-sm font-medium text-white transition-colors ${focus}`}
                >
                  Request a quote
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </button>
                <a
                  href="#specifications"
                  className={`hover:text-primary inline-flex min-h-11 items-center gap-3 text-sm text-zinc-700 transition-colors ${focus}`}
                >
                  View specifications
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </a>
              </div>
              <Link
                href="/tools"
                className={`hover:text-primary mt-5 inline-flex min-h-10 items-center gap-2 text-xs text-zinc-500 underline decoration-zinc-300 underline-offset-4 transition-colors ${focus}`}
              >
                Open psychrometric calculator
                <ArrowUpRight aria-hidden="true" className="size-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <nav
        aria-label="Product sections"
        className="sticky top-[60px] z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-md md:top-16"
      >
        <div className={container}>
          <div
            className={`grid ${sections.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}
          >
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`hover:border-primary hover:text-primary focus-visible:outline-primary flex min-h-12 min-w-0 items-center justify-center border-b-2 border-transparent px-2 py-3 text-center text-xs text-zinc-600 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 sm:min-h-15 sm:text-sm`}
              >
                {section.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section
        id="overview"
        aria-labelledby="overview-heading"
        className="scroll-mt-44 py-12 sm:scroll-mt-36 md:py-20 lg:py-24"
      >
        <div
          className={`${container} grid items-start gap-8 lg:grid-cols-[0.7fr_2fr] lg:gap-20`}
        >
          <div>
            <p className="text-primary text-[10px] font-medium tracking-[0.17em] uppercase sm:text-[11px]">
              The engineering
            </p>
            <h2
              id="overview-heading"
              className="mt-4 max-w-xs text-3xl leading-[1.15] sm:text-4xl"
            >
              A closer look.
            </h2>
          </div>
          <div className="min-w-0">
            <p className="max-w-3xl text-lg leading-8 text-zinc-800 sm:text-xl sm:leading-9">
              {product.description}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-500">
              {product.overview}
            </p>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-12">
              {product.features.map((feature) => (
                <div
                  key={feature.title}
                  className="border-t border-zinc-300 pt-5"
                >
                  <h3 className="text-lg leading-snug tracking-tight text-zinc-900 sm:text-xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-500">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="specifications"
        aria-labelledby="specifications-heading"
        className="scroll-mt-44 border-y border-zinc-200 bg-[#f5f6f2] py-12 sm:scroll-mt-36 md:py-20"
      >
        <div
          className={`${container} grid items-start gap-8 lg:grid-cols-[0.7fr_2fr] lg:gap-20`}
        >
          <div>
            <p className="text-primary text-[10px] font-medium tracking-[0.17em] uppercase sm:text-[11px]">
              Technical data
            </p>
            <h2
              id="specifications-heading"
              className="mt-4 max-w-xs text-3xl leading-[1.15] sm:text-4xl"
            >
              The details that matter.
            </h2>
            <p className="mt-5 text-sm text-zinc-500">{product.modelSeries}</p>
            <button
              type="button"
              onClick={() => setEnquiryOpen(true)}
              className={`text-primary decoration-primary/30 hover:decoration-primary mt-6 inline-flex min-h-11 items-center gap-3 text-sm underline underline-offset-4 ${focus}`}
            >
              Request a data sheet
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </button>
          </div>
          <table className="w-full table-fixed border-t border-zinc-400/60 text-left">
            <caption className="sr-only">
              Technical specifications for {product.title}
            </caption>
            <tbody>
              {product.specifications.map((spec) => (
                <tr key={spec.label} className="border-b border-zinc-300/70">
                  <th
                    scope="row"
                    className="w-[43%] py-5 pr-5 align-top text-[13px] leading-6 font-normal break-words text-zinc-500 sm:w-[42%] sm:pr-8 sm:text-sm"
                  >
                    {spec.label}
                  </th>
                  <td className="py-5 align-top text-sm leading-6 font-medium break-words text-zinc-800 sm:text-base">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {hasApplications && (
        <section
          id="applications"
          aria-labelledby="applications-heading"
          className="scroll-mt-44 py-12 sm:scroll-mt-36 md:py-20 lg:py-24"
        >
          <div className={container}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10">
              <div>
                <p className="text-primary text-[10px] font-medium tracking-[0.17em] uppercase sm:text-[11px]">
                  Built for real environments
                </p>
                <h2
                  id="applications-heading"
                  className="mt-4 text-3xl leading-[1.15] sm:text-4xl"
                >
                  Where it works.
                </h2>
              </div>
              <Link
                href="/industries"
                className={`hover:text-primary inline-flex min-h-11 items-center gap-3 text-sm text-zinc-500 ${focus}`}
              >
                All industries
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {product.applications.map((application) => (
                <Link
                  key={application.title}
                  href={application.href}
                  className={`group block min-w-0 ${focus}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
                    <Image
                      src={application.image}
                      alt={application.title}
                      fill
                      sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw"
                      className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.035]"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-5 border-b border-zinc-200 py-5">
                    <h3 className="group-hover:text-primary text-xl leading-snug tracking-tight text-zinc-800 transition-colors">
                      {application.title}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-primary mt-1 size-4 shrink-0"
                    />
                  </div>
                  <p className="mt-3 text-xs text-zinc-500">
                    Explore application
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="related-equipment"
        aria-labelledby="related-heading"
        className="scroll-mt-44 border-t border-zinc-200 py-12 sm:scroll-mt-36 md:py-20"
      >
        <div className={container}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10">
            <div>
              <p className="text-primary text-[10px] font-medium tracking-[0.17em] uppercase sm:text-[11px]">
                The wider range
              </p>
              <h2
                id="related-heading"
                className="mt-4 text-3xl leading-[1.15] sm:text-4xl"
              >
                Explore other equipment.
              </h2>
            </div>
            <Link
              href="/products"
              className={`hover:text-primary inline-flex min-h-11 items-center gap-3 text-sm text-zinc-500 ${focus}`}
            >
              View the collection
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {relatedProducts.map((related) => (
              <Link
                key={related.slug}
                href={`/products/${related.slug}`}
                className={`group flex min-w-0 flex-col border-t border-zinc-300 ${focus}`}
              >
                <p className="py-3.5 text-[10px] tracking-[0.13em] text-zinc-500 uppercase">
                  {related.category}
                </p>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f3f4f0]">
                  <Image
                    src={related.mainImage}
                    alt={related.title}
                    fill
                    sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw"
                    className={`${isProductCutout(related.mainImage) ? "object-contain p-8" : "object-cover"} transition-transform duration-700 motion-safe:group-hover:scale-[1.035]`}
                  />
                </div>
                <h3 className="group-hover:text-primary mt-5 text-xl leading-snug tracking-tight transition-colors">
                  {related.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-500">
                  {related.subtitle}
                </p>
                <div className="mt-auto pt-6">
                  <span className="flex min-h-11 items-center justify-between gap-3 border-b border-zinc-200 pb-3 text-xs text-zinc-700">
                    Explore product
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-primary size-3.5"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-[#f5f6f2] py-12 md:py-16">
        <div
          className={`${container} grid items-center gap-7 md:grid-cols-[1fr_auto] md:gap-14`}
        >
          <div>
            <p className="text-primary text-[10px] font-medium tracking-[0.17em] uppercase sm:text-[11px]">
              Let’s work through your requirements
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl leading-[1.15] sm:text-4xl">
              The right specification starts here.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-500">
              Tell us about your process, operating conditions, and available
              space. Our engineers will help you select the right configuration.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEnquiryOpen(true)}
            className={`bg-primary hover:bg-primary-dark inline-flex min-h-13 items-center justify-center gap-7 justify-self-start px-6 py-4 text-sm font-medium text-white transition-colors ${focus}`}
          >
            Talk to an engineer
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </section>
      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        defaultProduct={product.title}
      />
    </div>
  );
}
