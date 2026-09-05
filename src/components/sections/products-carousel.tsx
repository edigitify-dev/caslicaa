"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export function ProductsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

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
    <section className="relative bg-zinc-50/70 py-14 md:py-20 border-b border-zinc-200">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-24">
        {/* Header with Nav Controls */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                <Layers className="h-3.5 w-3.5" />
                Equipment Portfolio
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
                Engineered Product Lines
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-2 text-sm text-zinc-600 font-medium md:text-base">
                Swipe through our complete range of desiccant dehumidifiers, air handling units, and heat recovery equipment.
              </p>
            </Reveal>
          </div>

          {/* Carousel Navigation Buttons */}
          <Reveal delay={0.15} className="shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={() => scroll("left")}
                aria-label="Previous product"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                aria-label="Next product"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <Link
                href="/products"
                className="ml-2 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
              >
                View All <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Horizontal Carousel Track */}
        <div
          ref={scrollRef}
          className="scrollbar-hide flex gap-5 overflow-x-auto scroll-smooth pb-4 pt-2 snap-x snap-mandatory"
        >
          {siteConfig.products.map((product, index) => (
            <div
              key={product.title}
              className="group relative flex w-[280px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:w-[310px] sm:p-5"
            >
              <div>
                {/* Product Image Box */}
                <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-100 p-3">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="310px"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Category Pill Tag */}
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-800 shadow-xs backdrop-blur-md border border-zinc-200/80">
                    {product.category}
                  </span>
                </div>

                {/* Product Info */}
                <h3 className="text-base font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-primary line-clamp-1">
                  {product.title}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-600 leading-relaxed line-clamp-2">
                  {product.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs font-bold text-primary">
                <span>View Specifications</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
