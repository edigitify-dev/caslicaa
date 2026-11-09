"use client";

import {
  CmsText,
  CmsLink as Link,
  CmsImage as Image,
} from "@/components/cms/content";
import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { useProductCatalog } from "@/components/products/catalog-provider";
import type { CatalogProduct } from "@/lib/products-shared";
import {
  productImageContentKey,
  productTextContentKey,
} from "@/lib/cms-shared";

export function ProductsSection() {
  const { products } = useProductCatalog();
  const containerRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const displayedProducts = showAll ? products : products.slice(0, 4);

  return (
    <section
      id="products"
      className="relative border-t py-16 md:py-20 lg:py-24"
      style={{
        background: "var(--crystal-50)",
        borderColor: "var(--crystal-200)",
      }}
      ref={containerRef}
    >
      {/* Background Decor */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="bg-primary/5 absolute top-[10%] left-[5%] h-[800px] w-[800px] rounded-full blur-[120px]" />
        <div className="bg-primary-light/5 absolute right-[5%] bottom-[10%] h-[600px] w-[600px] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        <div className="relative flex flex-col items-start gap-10 lg:flex-row lg:gap-16">
          {/* Sticky Left Column */}
          <div className="z-20 w-full shrink-0 lg:sticky lg:top-32 lg:w-[40%]">
            <Reveal>
              <h2 className="text-2xl leading-[1.2] font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
                <CmsText>Engineered </CmsText>
                <br className="hidden lg:block" />
                <span className="from-primary to-primary-light bg-gradient-to-r bg-clip-text text-transparent">
                  <CmsText>Solutions</CmsText>
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2} className="mt-6 max-w-md">
              <p className="text-base leading-relaxed font-medium text-zinc-600 lg:text-lg">
                <CmsText>
                  Explore our comprehensive range of customized climate control
                  equipment, engineered for maximum efficiency and precision.
                </CmsText>
              </p>
            </Reveal>

            {/* Custom Progress Indicator for the side */}
            <div className="mt-10 hidden lg:block">
              <div className="relative h-[250px] w-1.5 overflow-hidden rounded-full bg-zinc-200/80 shadow-inner">
                <motion.div
                  className="from-primary to-primary-light absolute top-0 left-0 w-full rounded-full bg-gradient-to-b shadow-[0_0_15px_rgba(49,103,91,0.5)]"
                  style={{
                    height: useTransform(
                      scrollYProgress,
                      [0, 1],
                      ["0%", "100%"],
                    ),
                  }}
                />
              </div>
            </div>
          </div>

          {/* Scrolling Right Column (Cards) */}
          <div className="relative z-10 flex w-full flex-col gap-8 pb-12 lg:w-[60%] lg:gap-12">
            {displayedProducts.map((product, index) => (
              <ProductCard key={product.slug} product={product} index={index} />
            ))}

            {/* View More Button */}
            {products.length > 4 && (
              <div className="mt-4 flex justify-center">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="group border-primary/20 text-primary hover:bg-primary hover:shadow-primary/25 inline-flex items-center gap-2 rounded-full border bg-white px-6 py-3 text-sm font-bold shadow-sm transition-all duration-300 hover:scale-105 hover:text-white hover:shadow-lg"
                >
                  <span>
                    <CmsText>
                      {showAll ? "View Less" : "View All Products"}
                    </CmsText>
                  </span>
                  {showAll ? (
                    <ChevronUp className="h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1" />
                  ) : (
                    <ChevronDown className="h-5 w-5 transition-transform duration-500 group-hover:translate-y-1" />
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  index,
}: {
  product: CatalogProduct;
  index: number;
}) {
  const slug = product.slug;

  return (
    <motion.div
      initial={{ opacity: 0, y: 150, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-150px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group hover:shadow-3xl hover:shadow-primary/20 hover:border-primary/20 relative flex cursor-pointer flex-col overflow-hidden rounded-[2.5rem] border shadow-2xl transition-all duration-500 hover:-translate-y-2"
      style={{
        background:
          "linear-gradient(160deg, #ffffff 55%, var(--crystal-50) 100%)",
        borderColor: "var(--crystal-200)",
      }}
    >
      <Link
        href={`/products/${slug}`}
        className="absolute inset-0 z-30"
        aria-label={`View details for ${product.title}`}
      />
      {/* Content Top */}
      <div className="relative z-10 p-6 pb-4 lg:p-8 lg:pb-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl leading-tight font-bold tracking-tight text-zinc-900 lg:text-2xl">
            <CmsText cmsKey={productTextContentKey(product.slug, "heading")}>
              {product.title}
            </CmsText>
          </h3>
          <div className="group-hover:text-primary/20 pointer-events-none shrink-0 font-mono text-4xl leading-none font-black text-zinc-300/80 transition-all duration-500 select-none">
            <CmsText>0</CmsText>
            {index + 1}
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 lg:text-base">
          <CmsText
            cmsKey={productTextContentKey(product.slug, "paragraph")}
          >
            {product.description}
          </CmsText>
        </p>

        <div className="text-primary mt-6 flex items-center gap-2 text-sm font-bold transition-colors">
          <span className="relative overflow-hidden">
            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">
              <CmsText>Ask about this</CmsText>
            </span>
            <span className="text-primary-light absolute top-0 left-0 inline-block translate-y-full transition-transform duration-300 group-hover:translate-y-0">
              <CmsText>Ask about this</CmsText>
            </span>
          </span>
          <ArrowUpRight className="group-hover:text-primary-light h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
      </div>

      {/* Image Bottom */}
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden border-t border-zinc-100 bg-zinc-50 p-6 transition-colors duration-500 group-hover:bg-zinc-100 lg:h-64">
        {product.image && (
          <div className="relative z-10 h-full w-full transition-transform duration-700 ease-out group-hover:-translate-y-4 group-hover:scale-110">
            <Image
              src={product.image}
              cmsKey={productImageContentKey(product.slug)}
              alt={product.title}
              fill
              unoptimized={/^https?:\/\//.test(product.image)}
              className="object-contain drop-shadow-2xl"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>
        )}
      </div>

      {/* Hover Gradient Overlay over the whole card */}
      <div className="to-primary/5 pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-transparent via-transparent opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}
