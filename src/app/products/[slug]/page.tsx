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
      <section className="relative border-b border-zinc-200/80 bg-white pb-10 pt-28 md:pb-14 md:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation & Back Link */}
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                <Link href="/" className="transition-colors hover:text-zinc-900">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <Link href="/products" className="transition-colors hover:text-zinc-900">
                  Products
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
                <span className="font-semibold text-primary line-clamp-1">
                  {product.title}
                </span>
              </nav>

              <Link
                href="/products"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-900"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                All Products
              </Link>
            </div>
          </Reveal>

          {/* Model Series & Dew Point Tag */}
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
                {product.category}
              </span>
              <span className="text-zinc-300">•</span>
              <span className="text-xs font-bold text-zinc-600">
                {product.modelSeries}
              </span>
              <span className="text-zinc-300">•</span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {product.dewPointRating}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl lg:leading-tight">
              {product.title}
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-4 text-base font-medium text-zinc-600 md:text-lg leading-relaxed max-w-3xl">
              {product.description}
            </p>
          </Reveal>

          {/* Quick Specifications Pill Bar */}
          <Reveal delay={0.2} className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              {product.specifications.slice(0, 3).map((spec) => (
                <div
                  key={spec.label}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50/80 px-4 py-1.5 text-xs font-semibold text-zinc-800"
                >
                  <span className="text-zinc-500">{spec.label}:</span>
                  <span className="font-bold text-zinc-900">{spec.value}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Primary Action Buttons */}
          <Reveal delay={0.25} className="mt-8">
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover active:scale-[0.99]"
              >
                <span>Request Data Sheet &amp; Quote</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-6 py-3.5 text-sm font-bold text-zinc-900 transition-all hover:bg-zinc-100"
              >
                <span>Psychrometric Calculator</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Interactive Product Gallery Showcase */}
      <section className="bg-zinc-50/70 py-12 md:py-16 border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Interactive Viewer Frame */}
            <div className="lg:col-span-8">
              <Reveal>
                <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-xl">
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
                        className="object-contain p-4 transition-transform duration-500 hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Caption & Fullscreen Trigger */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl bg-white/90 backdrop-blur-md px-4 py-2.5 border border-zinc-200 shadow-sm text-xs font-semibold text-zinc-800">
                    <span className="truncate">{activeImage.caption}</span>
                    <button
                      onClick={() => setIsFullscreenGalleryOpen(true)}
                      className="inline-flex items-center gap-1.5 text-primary hover:text-primary-hover shrink-0 font-bold"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Expand View</span>
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Thumbnail Strip Column */}
            <div className="lg:col-span-4 flex flex-col justify-between h-full">
              <Reveal delay={0.1}>
                <div className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Product &amp; Assembly Photos ({product.gallery.length})
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
                  {product.gallery.map((img, idx) => {
                    const isSelected = idx === selectedImageIndex;
                    return (
                      <button
                        key={img.url}
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-white p-2 transition-all ${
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
              <Reveal delay={0.2} className="mt-6">
                <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs">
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
      <section className="relative py-16 md:py-24 bg-white border-b border-zinc-200 overflow-hidden">
        {/* Architectural Dot Grid Accent Background */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Narrative & Compliance Bar */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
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
              <div className="absolute left-[32px] -translate-x-1/2 top-6 bottom-8 w-0.5 bg-gradient-to-b from-primary via-primary/30 to-zinc-200 hidden sm:block" />

              <div className="flex flex-col gap-8 sm:gap-10">
                {product.features.map((feature, idx) => (
                  <Reveal key={feature.title} delay={idx * 0.08}>
                    <div className="group relative flex flex-col sm:flex-row items-start gap-4 sm:gap-6 pl-0 sm:pl-2">
                      {/* Node Circle along vertical track */}
                      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border-2 border-zinc-200 text-zinc-900 font-black text-sm shadow-xs transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white group-hover:shadow-md group-hover:scale-110 z-10">
                        0{idx + 1}
                      </div>

                      {/* Cardless Feature Row */}
                      <div className="flex-1 pb-6 sm:pb-8 border-b border-zinc-200/70 group-last:border-b-0 group-last:pb-0 transition-colors">
                        <h3 className="text-base sm:text-lg font-bold text-zinc-900 tracking-tight transition-colors duration-200 group-hover:text-primary flex items-center gap-2">
                          <span>{feature.title}</span>
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-zinc-600 font-medium leading-relaxed">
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
      <section className="py-16 md:py-24 bg-zinc-50/70 border-b border-zinc-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Technical Data
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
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
                    className={`grid grid-cols-1 sm:grid-cols-12 px-6 py-4 text-sm font-medium ${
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
        <section className="py-16 md:py-24 bg-white border-b border-zinc-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Industrial Fit
                </span>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                  Recommended Applications
                </h2>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {product.applications.map((app) => (
                <Link
                  key={app.title}
                  href={app.href}
                  className="group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 aspect-[16/10] p-6 text-white transition-all hover:scale-[1.02] hover:shadow-xl"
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
      <section className="py-16 bg-zinc-50 border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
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
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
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
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8 sm:p-12 shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
              Need Sizing Assistance for {product.title}?
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base font-medium text-zinc-600 leading-relaxed">
              Our engineering team calculates exact CFM airflow, latent heat load, and thermal reactivation requirements for your specific plant layout.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-md">
          <button
            onClick={() => setIsFullscreenGalleryOpen(false)}
            aria-label="Close fullscreen view"
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl">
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
