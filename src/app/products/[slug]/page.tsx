"use client";

import React, { use, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ContentImage as Image } from "@/components/ui/content-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  Factory,
  Layers,
  Maximize2,
  PhoneCall,
  ShieldCheck,
  Sliders,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { EnquiryModal } from "@/components/products/enquiry-modal";
import {
  detailedProducts,
  getDetailedProductBySlug,
  getRelatedProducts,
  ProductDetail,
} from "@/config/products";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getDetailedProductBySlug(slug);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFullscreenGalleryOpen, setIsFullscreenGalleryOpen] = useState(false);

  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product.slug, 3);
  const activeImage = product.gallery[selectedImageIndex] ?? product.gallery[0];

  return (
    <div className="bg-white text-zinc-900 min-h-screen">
      {/* 1. Architectural Header Section */}
      <section className="relative border-b border-zinc-200/80 bg-white pb-8 pt-24 sm:pb-10 md:pb-14 md:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation & Back Link */}
          <Reveal>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6 sm:gap-4">
              <nav className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 text-[11px] font-medium text-zinc-500 sm:gap-2 sm:text-xs">
                <Link href="/" className="transition-colors hover:text-zinc-900">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <Link href="/products" className="transition-colors hover:text-zinc-900">
                  Products
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <span className="max-w-[12rem] truncate font-semibold text-primary sm:max-w-none">
                  {product.title}
                </span>
              </nav>

              <Link
                href="/products"
                className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-900"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                All Products
              </Link>
            </div>
          </Reveal>

          {/* Model Series & Dew Point Tag */}
          <Reveal delay={0.05}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary/8 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-primary sm:bg-transparent sm:px-0 sm:py-0 sm:text-xs">
                {product.category}
              </span>
              <span className="text-zinc-300">•</span>
              <span className="text-[11px] font-bold text-zinc-600 sm:text-xs">
                {product.modelSeries}
              </span>
              <span className="text-zinc-300">•</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 sm:bg-transparent sm:px-0 sm:py-0 sm:text-xs">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {product.dewPointRating}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="max-w-4xl text-balance text-3xl font-extrabold leading-[1.08] tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl lg:leading-tight">
              {product.title}
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-3 max-w-3xl text-sm font-medium leading-relaxed text-zinc-600 sm:mt-4 sm:text-base md:text-lg">
              {product.description}
            </p>
          </Reveal>

          {/* Quick Specifications Pill Bar */}
          <Reveal delay={0.2} className="mt-5 sm:mt-6">
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              {product.specifications.slice(0, 3).map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`flex min-w-0 flex-col items-start gap-0.5 rounded-2xl border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2.5 text-[11px] font-semibold text-zinc-800 sm:inline-flex sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:px-4 sm:py-1.5 sm:text-xs ${idx === 2 ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  <span className="text-[10px] font-medium text-zinc-500 sm:text-inherit">{spec.label}</span>
                  <span className="w-full break-words font-bold leading-snug text-zinc-900 sm:w-auto">{spec.value}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Primary Action Buttons */}
          <Reveal delay={0.25} className="mt-6 sm:mt-8">
            <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover active:scale-[0.99] sm:w-auto sm:px-6"
              >
                <span>Request Data Sheet &amp; Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href="/tools"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3.5 text-sm font-bold text-zinc-900 transition-all hover:bg-zinc-100 sm:w-auto sm:bg-zinc-50 sm:px-6"
              >
                <span>Psychrometric Calculator</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Interactive Product Gallery Showcase */}
      <section className="border-b border-zinc-200 bg-zinc-50/70 py-8 sm:py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-5 sm:gap-8 lg:grid-cols-12">
            {/* Main Interactive Viewer Frame */}
            <div className="lg:col-span-8">
              <Reveal>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-zinc-200/90 bg-white p-2.5 shadow-lg sm:aspect-[16/10] sm:rounded-3xl sm:p-6 sm:shadow-xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeImage.url}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activeImage.url}
                        alt={activeImage.alt}
                        fill
                        priority
                        sizes="(max-width: 1200px) 100vw, 800px"
                        className="object-contain p-1 transition-transform duration-500 sm:p-4 sm:hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Caption & Fullscreen Trigger */}
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-white/95 px-3 py-2 text-[10px] font-semibold text-zinc-800 shadow-sm backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4 sm:gap-4 sm:rounded-2xl sm:px-4 sm:py-2.5 sm:text-xs">
                    <span className="truncate">{activeImage.caption}</span>
                    <button
                      onClick={() => setIsFullscreenGalleryOpen(true)}
                      aria-label="Expand product image"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg p-1 font-bold text-primary hover:text-primary-hover sm:p-0"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Expand View</span>
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Thumbnail Strip Column */}
            <div className="flex h-full flex-col justify-between lg:col-span-4">
              <Reveal delay={0.1}>
                <div className="mb-2.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500 sm:mb-3 sm:text-xs">
                  Product &amp; Assembly Photos ({product.gallery.length})
                </div>
                <div className="scrollbar-hide -mx-5 flex snap-x gap-2.5 overflow-x-auto px-5 pb-1 sm:-mx-6 sm:gap-3 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0">
                  {product.gallery.map((img, idx) => {
                    const isSelected = idx === selectedImageIndex;
                    return (
                      <button
                        key={img.url}
                        type="button"
                        aria-label={`Show ${img.alt}`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`group relative aspect-[4/3] w-28 shrink-0 snap-start overflow-hidden rounded-xl border bg-white p-1.5 transition-all sm:w-32 sm:rounded-2xl sm:p-2 lg:w-full ${
                          isSelected
                            ? "border-primary ring-2 ring-primary/20 shadow-md"
                            : "border-zinc-200 hover:border-zinc-400 opacity-80 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img.url}
                          alt={img.alt}
                          fill
                          sizes="200px"
                          className="object-contain p-1"
                        />
                      </button>
                    );
                  })}
                </div>
              </Reveal>

              {/* Plant QA Notice */}
              <Reveal delay={0.2} className="mt-4 sm:mt-6">
                <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 mb-1">
                    <Factory className="h-4 w-4 text-primary" />
                    <span>In-House Manufacturing Guarantee</span>
                  </div>
                  <p className="text-xs text-zinc-600 font-medium leading-relaxed">
                    Fabricated, assembled, and 100% pre-dispatch tested at Casilica&apos;s dual pre-engineered facilities in Delhi NCR.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Detailed Technical Overview & Cardless Features Showcase */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-white py-12 md:py-24">
        {/* Architectural Dot Grid Accent Background */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-9 sm:gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Narrative & Compliance Bar */}
            <div className="lg:sticky lg:top-32 lg:col-span-5">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary mb-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  Engineering Principles
                </div>
                <h2 className="text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl leading-tight">
                  Designed for the exact moisture load you carry.
                </h2>
                <p className="mt-4 text-sm md:text-base font-medium text-zinc-600 leading-relaxed">
                  {product.overview}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-8">
                {/* Minimalist Cardless Quality Standards Strip */}
                <div className="relative border-l-4 border-primary bg-gradient-to-r from-primary/5 via-primary/[0.02] to-transparent py-3.5 pl-4 pr-3 rounded-r-xl">
                  <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Quality Standards Compliance</span>
                  </div>
                  <p className="text-xs text-zinc-600 font-medium leading-relaxed">
                    Built to ISO 9001:2015, CE certification, and cGMP cleanroom criteria with full qualification documentation protocols (IQ/OQ/PQ).
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Cardless Connected Timeline Track */}
            <div className="lg:col-span-7 relative">
              {/* Connected Vertical Timeline Guide Line (Perfectly Centered) */}
              <div className="absolute bottom-8 left-5 top-5 w-px bg-gradient-to-b from-primary via-primary/30 to-zinc-200 sm:left-6" />

              <div className="flex flex-col gap-3 sm:gap-8">
                {product.features.map((feature, idx) => (
                  <Reveal key={feature.title} delay={idx * 0.08}>
                    <div className="group relative flex items-start gap-3 sm:gap-6 sm:pl-2">
                      {/* Node Circle along vertical track */}
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-primary/20 bg-white text-xs font-black text-primary shadow-sm transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:h-12 sm:w-12 sm:rounded-2xl sm:text-sm sm:group-hover:scale-110 sm:group-hover:shadow-md">
                        0{idx + 1}
                      </div>

                      {/* Cardless Feature Row */}
                      <div className="min-w-0 flex-1 rounded-2xl border border-zinc-200/70 bg-white/90 p-4 shadow-xs transition-colors sm:rounded-none sm:border-0 sm:border-b sm:border-zinc-200/70 sm:bg-transparent sm:px-0 sm:pb-6 sm:pt-1 sm:shadow-none sm:group-last:border-b-0 sm:group-last:pb-0">
                        <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-zinc-900 transition-colors duration-200 group-hover:text-primary sm:text-lg">
                          <span>{feature.title}</span>
                        </h3>
                        <p className="mt-1.5 text-xs font-medium leading-relaxed text-zinc-600 sm:mt-2 sm:text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full Specifications Table Section */}
      <section className="border-b border-zinc-200 bg-zinc-50/70 py-12 md:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mb-7 text-center sm:mb-10">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary sm:text-xs">
              Technical Data
            </span>
            <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
              Engineering Specifications
            </h2>
            <p className="mt-2 text-sm text-zinc-600 font-medium">
              Standard operational parameters for the {product.title} series.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-md">
              <div className="divide-y divide-zinc-200">
                {product.specifications.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className={`grid grid-cols-1 px-4 py-3.5 text-sm font-medium sm:grid-cols-12 sm:px-6 sm:py-4 ${
                      idx % 2 === 0 ? "bg-white" : "bg-zinc-50/60"
                    }`}
                  >
                    <div className="sm:col-span-5 font-bold text-zinc-900 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {spec.label}
                    </div>
                    <div className="sm:col-span-7 text-zinc-700 font-semibold mt-1 sm:mt-0">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Recommended Applications Section */}
      {product.applications && product.applications.length > 0 && (
        <section className="border-b border-zinc-200 bg-white py-12 md:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-7 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Industrial Fit
                </span>
                <h2 className="mt-1 text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                  Recommended Applications
                </h2>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {product.applications.map((app) => (
                <Link
                  key={app.title}
                  href={app.href}
                  className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 p-5 text-white transition-all hover:shadow-xl sm:aspect-[16/10] sm:p-6 sm:hover:scale-[1.02]"
                >
                  <Image
                    src={app.image}
                    alt={app.title}
                    fill
                    sizes="400px"
                    className="object-cover opacity-85 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-zinc-950/20 to-transparent" />
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold tracking-tight text-white group-hover:text-primary-light transition-colors">
                      {app.title}
                    </h3>
                    <div className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary-light">
                      <span>View Sector Case</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. More Products Portfolio Carousel */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-7 text-center sm:mb-10">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              More Engineered Products
            </h2>
            <p className="mt-1 text-sm text-zinc-600 font-medium">
              Explore other dehumidification, air handling, and energy recovery systems.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/products/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs transition-all duration-300 hover:border-primary/40 hover:shadow-lg sm:p-6 sm:hover:-translate-y-1"
              >
                <div>
                  <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-100 p-2">
                    <Image
                      src={rel.mainImage}
                      alt={rel.title}
                      fill
                      sizes="300px"
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary block mb-1">
                    {rel.category}
                  </span>
                  <h3 className="text-base font-bold tracking-tight text-zinc-900 group-hover:text-primary transition-colors line-clamp-1">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-xs text-zinc-600 font-medium line-clamp-2 leading-relaxed">
                    {rel.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-bold text-primary">
                  <span>View Details</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Contact Consultation Banner */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5 shadow-lg sm:p-12">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Need Sizing Assistance for {product.title}?
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base font-medium text-zinc-600 leading-relaxed">
              Our engineering team calculates exact CFM airflow, latent heat load, and thermal reactivation requirements for your specific plant layout.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover sm:w-auto sm:px-7"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Enquire About This Model</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {isFullscreenGalleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95 p-2 backdrop-blur-md sm:p-4">
          <button
            onClick={() => setIsFullscreenGalleryOpen(false)}
            aria-label="Close fullscreen view"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative aspect-[4/3] max-h-[80dvh] w-full max-w-5xl overflow-hidden rounded-2xl sm:aspect-[16/10]">
            <Image
              src={activeImage.url}
              alt={activeImage.alt}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* Enquiry Modal */}
      <EnquiryModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultProduct={product.title}
      />
    </div>
  );
}
