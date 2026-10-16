"use client";

import { useRef } from "react";
import { ContentImage as Image } from "@/components/ui/content-image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

function getProductSlug(title: string): string {
  if (title.includes("Desiccant Dehumidifiers")) return "desiccant-dehumidifiers";
  if (title.includes("Refrigerant Dehumidifier")) return "refrigerant-dehumidifier";
  if (title.includes("FBD-AirMaXX")) return "fbd-airmaxx-ahu-process";
  if (title.includes("Steam Humidifier")) return "steam-humidifier";
  if (title.includes("Ultrasonic Humidifier")) return "ultrasonic-humidifier";
  if (title.includes("Air Handling Units")) return "air-handling-units";
  if (title.includes("VOC Abatement")) return "voc-abatement-system";
  if (title.includes("Desiccant Rotor")) return "desiccant-rotor";
  if (title.includes("Plate Type Heat Exchanger")) return "plate-type-heat-exchanger";
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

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
      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        {/* Header with Nav Controls */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div className="max-w-2xl">
            <Reveal delay={0.05}>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl lg:text-4xl">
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
                aria-label="Scroll products left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-all hover:border-primary hover:bg-primary hover:text-white shadow-xs"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                aria-label="Scroll products right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-all hover:border-primary hover:bg-primary hover:text-white shadow-xs"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={scrollRef}
          className="scrollbar-hide flex gap-5 overflow-x-auto scroll-smooth pb-4 pt-2 snap-x snap-mandatory"
        >
          {siteConfig.products.map((product) => (
            <Link
              key={product.title}
              href={`/products/${getProductSlug(product.title)}`}
              className="group relative flex w-[280px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:w-[310px] sm:p-5"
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
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-primary">
                  {product.category}
                </span>
                <h3 className="mt-1 text-base font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-primary line-clamp-1">
                  {product.title}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-600 leading-relaxed line-clamp-2">
                  {product.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs font-bold text-primary">
                <span>View Specifications &amp; Gallery</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
