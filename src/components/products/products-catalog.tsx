"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ContentImage as Image } from "@/components/ui/content-image";
import Link from "next/link";
import {
  ArrowUpRight,
  CloudDrizzle,
  Droplets,
  Fan,
  Filter,
  RotateCw,
  SlidersHorizontal,
  Snowflake,
  Wind,
  type LucideIcon,
} from "lucide-react";

import { EnquiryModal } from "@/components/products/enquiry-modal";
import { siteConfig } from "@/config/site";

const categoryIcons: Record<string, LucideIcon> = {
  Desiccant: Droplets,
  Refrigerant: Snowflake,
  Humidification: CloudDrizzle,
  "Air Handling": Fan,
  "Drying Systems": Wind,
  "Energy Recovery": RotateCw,
  "Air Quality": Filter,
};

export function ProductsCatalog() {
  const [active, setActive] = useState<string>("Show All");
  const [enquiryProduct, setEnquiryProduct] = useState<string | undefined>(undefined);
  const [modalOpen, setModalOpen] = useState(false);

  const openEnquiry = (product?: string) => {
    setEnquiryProduct(product);
    setModalOpen(true);
  };

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const product of siteConfig.products) {
      map.set(product.category, (map.get(product.category) ?? 0) + 1);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (active === "Show All") return siteConfig.products;
    return siteConfig.products.filter((product) => product.category === active);
  }, [active]);

  return (
    <div className="relative z-10">
      {/* Filter Tabs — full-bleed band, content aligned to the page grid */}
      <div className="sticky top-[68px] z-30 mb-10 w-full border-b border-black/5 bg-zinc-50/95 py-3 backdrop-blur-md md:top-[72px] md:mb-16 md:py-5">
        <div className="scrollbar-hide mx-auto flex max-w-[1800px] gap-2 overflow-x-auto px-5 sm:px-6 md:px-12 lg:px-24">
          {siteConfig.productCategories.map((category) => {
            const isActive = active === category;
            const count =
              category === "Show All"
                ? siteConfig.products.length
                : (counts.get(category) ?? 0);

            return (
              <button
                key={category}
                onClick={() => setActive(category)}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-colors duration-300 md:px-5 md:text-xs ${
                  isActive
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-category-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-lg shadow-primary/25"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {category}
                  <span
                    className={`ml-1.5 ${isActive ? "text-white/70" : "text-zinc-400"}`}
                  >
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <ProductCard
                key={product.title}
                product={product}
                onAskAboutThis={() => openEnquiry(product.title)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-24 text-center text-zinc-500">
            No products in this category yet.
          </div>
        )}

        {/* Not sure which one fits? */}
        <div className="mt-16 flex flex-col items-center gap-6 rounded-[2rem] border border-black/5 bg-white px-6 py-10 text-center shadow-sm md:mt-20 md:px-12 md:py-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <SlidersHorizontal className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 md:text-xl">
              Not sure which one fits?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-500 md:text-base">
              Tell us your RH target, load and space, and we&apos;ll size the
              right system, usually within one working day.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEnquiry()}
            className="rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-hover hover:shadow-primary/40 hover:scale-105"
          >
            Use the Selection Tool
          </button>
        </div>
      </div>

      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProduct={enquiryProduct}
      />
    </div>
  );
}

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

function ProductCard({
  product,
  onAskAboutThis,
}: {
  product: (typeof siteConfig.products)[number];
  onAskAboutThis: () => void;
}) {
  const Icon = categoryIcons[product.category] ?? Fan;
  const productSlug = getProductSlug(product.title);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/15"
    >
      {/* Image Link */}
      <Link
        href={`/products/${productSlug}`}
        className="relative flex h-56 w-full items-center justify-center overflow-hidden border-b border-black/5 bg-zinc-50 p-8 transition-colors duration-500 group-hover:bg-zinc-100"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 blur-2xl transition-transform duration-700 group-hover:scale-125" />
        {product.image && (
          <div className="relative z-10 h-full w-full transition-transform duration-700 ease-out group-hover:scale-110">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain drop-shadow-xl"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col p-6 md:p-7">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            {product.category}
          </span>
        </div>

        <h3 className="text-lg font-bold tracking-tight text-zinc-900 leading-snug group-hover:text-primary transition-colors">
          <Link href={`/products/${productSlug}`}>
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 line-clamp-3">
          {product.description}
        </p>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
          <Link
            href={`/products/${productSlug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-900 hover:text-primary transition-colors"
          >
            <span>View Specs &amp; Gallery</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
          </Link>

          <button
            type="button"
            onClick={onAskAboutThis}
            className="rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary transition-all hover:bg-primary hover:text-white"
          >
            Enquire
          </button>
        </div>
      </div>
    </motion.div>
  );
}
