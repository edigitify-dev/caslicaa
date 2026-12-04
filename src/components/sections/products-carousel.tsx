"use client";

import { CmsText, CmsLink as Link } from "@/components/cms/content";
import { useId, useRef } from "react";
import { ContentImage as Image } from "@/components/ui/content-image";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { useProductCatalog } from "@/components/products/catalog-provider";

export function ProductsCarousel() {
  const { products } = useProductCatalog();
  const scrollRef = useRef<HTMLDivElement>(null);
  const carouselId = useId();

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative border-b border-zinc-200 bg-zinc-50/70 py-14 md:py-20">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="mb-10">
          <div className="max-w-2xl">
            <Reveal delay={0.05}>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
                <CmsText>Engineered Product Lines</CmsText>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-2 text-sm font-medium text-zinc-600 md:text-base">
                <CmsText>
                  Swipe through our complete range of desiccant dehumidifiers,
                  air handling units, and heat recovery equipment.
                </CmsText>
              </p>
            </Reveal>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll products left"
            aria-controls={carouselId}
            className="hover:border-primary hover:bg-primary focus-visible:outline-primary absolute top-1/2 -left-4 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-md transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 sm:-left-5"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <div
            id={carouselId}
            ref={scrollRef}
            className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pt-2 pb-4"
          >
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group hover:border-primary/40 relative flex w-[280px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[310px] sm:p-5"
              >
                <div>
                  {/* Product Image Box - CLEAN WITHOUT CAPSULE */}
                  <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-100 p-3">
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="310px"
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Product Info */}
                  <h3 className="group-hover:text-primary mt-1 line-clamp-1 text-base font-bold tracking-tight text-zinc-900 transition-colors">
                    <CmsText>{product.title}</CmsText>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                    <CmsText>{product.description}</CmsText>
                  </p>
                </div>

                {/* Action Link */}
                <div className="text-primary mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs font-bold">
                  <span>
                    <CmsText>View Specifications &amp; Gallery</CmsText>
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll products right"
            aria-controls={carouselId}
            className="hover:border-primary hover:bg-primary focus-visible:outline-primary absolute top-1/2 -right-4 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-md transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 sm:-right-5"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
