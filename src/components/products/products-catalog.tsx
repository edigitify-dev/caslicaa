"use client";




import { CmsText, CmsLink as Link } from "@/components/cms/content";
import { useMemo, useState } from "react";

import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";

import { EnquiryModal } from "@/components/products/enquiry-modal";
import { ContentImage as Image } from "@/components/ui/content-image";
import { siteConfig } from "@/config/site";

type CatalogProduct = (typeof siteConfig.products)[number];

const displayTitles: Record<string, string> = {
  "refrigerant-dehumidifier": "Refrigerant Dehumidifiers",
  "fbd-airmaxx-ahu-process": "FBD-AirMaXX Process AHU",
  "voc-abatement-system": "VOC Abatement & Recovery",
  "plate-type-heat-exchanger": "Plate Type Heat Exchangers",
};

export function ProductsCatalog() {
  const [active, setActive] = useState<string>("Show All");
  const [query, setQuery] = useState("");
  const [enquiryProduct, setEnquiryProduct] = useState<string | undefined>();
  const [modalOpen, setModalOpen] = useState(false);

  const openEnquiry = (product?: string) => {
    setEnquiryProduct(product);
    setModalOpen(true);
  };

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return siteConfig.products.filter(
      (product) =>
        (active === "Show All" || product.category === active) &&
        `${product.title} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(search),
    );
  }, [active, query]);

  const resetFilters = () => {
    setActive("Show All");
    setQuery("");
  };

  return (
    <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-16 xl:px-20">
      <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
        <div>
          <p className="text-primary text-[11px] font-medium tracking-[0.16em] uppercase">
            <CmsText>Equipment, with purpose</CmsText>
          </p>
          <h2
            id="catalogue-heading"
            className="mt-3 text-3xl font-medium tracking-[-0.045em] text-zinc-900 sm:text-4xl lg:text-[42px]"
          >
            <CmsText>Explore our engineering.</CmsText>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-500">
            <CmsText>
              Nine product lines. Each built to solve a specific air challenge.
            </CmsText>
          </p>
        </div>
        <div className="relative w-full sm:w-64 lg:w-72">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Find a product"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="focus:border-primary focus-visible:outline-primary h-12 w-full border-b border-zinc-300 bg-transparent pr-9 pl-7 text-sm text-zinc-800 transition-colors outline-none placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="hover:text-primary focus-visible:outline-primary absolute top-1/2 right-0 flex size-9 -translate-y-1/2 items-center justify-center text-zinc-500 focus-visible:outline-2"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter products by category"
        className="mt-9 grid grid-cols-2 border-t border-zinc-200 sm:mt-11 sm:grid-cols-4 xl:grid-cols-8"
      >
        {siteConfig.productCategories.map((category) => {
          const isActive = active === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              aria-controls="product-results"
              onClick={() => setActive(category)}
              className={`focus-visible:outline-primary relative flex min-h-14 min-w-0 items-center justify-between gap-2 border-b px-3 py-3 text-left text-[11px] transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 sm:px-4 sm:text-xs lg:min-h-16 xl:px-3 2xl:px-4 ${isActive ? "border-primary text-primary-dark after:bg-primary bg-[#f1f4ef] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-px" : "hover:text-primary border-zinc-200 text-zinc-500 hover:bg-zinc-50"}`}
            >
              <span>
                <CmsText>
                  {category === "Show All" ? "All products" : category}
                </CmsText>
              </span>
            </button>
          );
        })}
      </div>

      <div id="product-results" className="min-w-0">
        <div className="flex min-h-20 flex-wrap items-center justify-between gap-x-5 gap-y-1 py-5 md:min-h-24">
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-xs text-zinc-500"
          >
            <span className="font-medium text-zinc-800">
              <CmsText>{String(filtered.length).padStart(2, "0")}</CmsText>
            </span>
            <CmsText> </CmsText>
            <CmsText>{filtered.length === 1 ? "product" : "products"}</CmsText>
            <CmsText>
              {active !== "Show All" ? ` in ${active}` : " in the collection"}
            </CmsText>
            <CmsText>
              {query.trim() ? ` matching “${query.trim()}”` : ""}
            </CmsText>
          </p>
          {active !== "Show All" || query ? (
            <button
              type="button"
              onClick={resetFilters}
              className="text-primary focus-visible:outline-primary inline-flex min-h-9 items-center gap-2 text-xs hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <CmsText>Reset filters</CmsText>
              <X aria-hidden="true" className="size-3" />
            </button>
          ) : (
            <span className="hidden text-[11px] text-zinc-400 sm:block">
              <CmsText>Designed around your process.</CmsText>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16 xl:gap-x-10">
          {filtered.map((product) => (
            <ProductCard
              key={product.title}
              product={product}
              number={siteConfig.products.indexOf(product) + 1}
              onAskAboutThis={() => openEnquiry(product.title)}
            />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="border-y border-zinc-200 py-20 text-center">
            <h3 className="text-xl font-medium tracking-tight text-zinc-800">
              <CmsText>No matching products</CmsText>
            </h3>
            <p className="mt-3 text-sm text-zinc-500">
              <CmsText>
                Try another search or explore the full collection.
              </CmsText>
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="text-primary focus-visible:outline-primary mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <CmsText>View all products</CmsText>
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        )}
      </div>

      <div className="mt-16 grid gap-8 border-t border-zinc-300 pt-10 md:mt-24 md:grid-cols-[1fr_auto] md:items-center md:gap-14 md:pt-12">
        <div>
          <p className="text-primary text-[11px] font-medium tracking-[0.14em] uppercase">
            <CmsText>A conversation with our engineers</CmsText>
          </p>
          <h2 className="mt-3 max-w-2xl text-2xl leading-tight font-medium tracking-[-0.035em] text-zinc-900 sm:text-3xl">
            <CmsText>Your process deserves the right system.</CmsText>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-500">
            <CmsText>
              Share your humidity target, airflow, and space. We’ll help you
              specify the equipment around it.
            </CmsText>
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEnquiry()}
          className="bg-primary hover:bg-primary-dark focus-visible:outline-primary inline-flex min-h-13 items-center justify-center gap-8 justify-self-start px-6 py-4 text-sm font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <CmsText>Discuss your project</CmsText>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </button>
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
  if (title.includes("Desiccant Dehumidifiers"))
    return "desiccant-dehumidifiers";
  if (title.includes("Refrigerant Dehumidifier"))
    return "refrigerant-dehumidifier";
  if (title.includes("FBD-AirMaXX")) return "fbd-airmaxx-ahu-process";
  if (title.includes("Steam Humidifier")) return "steam-humidifier";
  if (title.includes("Ultrasonic Humidifier")) return "ultrasonic-humidifier";
  if (title.includes("Air Handling Units")) return "air-handling-units";
  if (title.includes("VOC Abatement")) return "voc-abatement-system";
  if (title.includes("Desiccant Rotor")) return "desiccant-rotor";
  if (title.includes("Plate Type Heat Exchanger"))
    return "plate-type-heat-exchanger";
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function ProductCard({
  product,
  number,
  onAskAboutThis,
}: {
  product: CatalogProduct;
  number: number;
  onAskAboutThis: () => void;
}) {
  const productSlug = getProductSlug(product.title);
  const isPhotograph = product.image === "/products/5.png";

  return (
    <article className="group flex min-w-0 flex-col border-t border-zinc-300">
      <div className="flex items-center justify-between gap-4 py-3.5">
        <span className="text-[10px] font-medium tracking-[0.13em] text-zinc-500 uppercase">
          <CmsText>{product.category}</CmsText>
        </span>
        <span
          aria-hidden="true"
          className="font-mono text-[10px] text-zinc-400"
        >
          <CmsText>{String(number).padStart(2, "0")}</CmsText>
        </span>
      </div>
      <Link
        href={`/products/${productSlug}`}
        aria-label={`Explore ${product.title}`}
        className="focus-visible:outline-primary relative block aspect-[4/3] overflow-hidden bg-[#f3f4f0] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div
          className={`absolute transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035] ${isPhotograph ? "inset-0" : "inset-x-[9%] inset-y-[12%]"}`}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            className={isPhotograph ? "object-cover" : "object-contain"}
            sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, (max-width: 1599px) 28vw, 450px"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col pt-5 md:pt-6">
        <h3 className="text-xl leading-[1.3] font-medium tracking-[-0.035em] text-zinc-900 xl:text-[22px]">
          <Link
            href={`/products/${productSlug}`}
            className="hover:text-primary focus-visible:outline-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <CmsText>{displayTitles[productSlug] ?? product.title}</CmsText>
          </Link>
        </h3>
        <p className="mt-3 text-[13px] leading-6 text-zinc-500">
          <CmsText>{product.description}</CmsText>
        </p>
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-zinc-200 pb-2">
            <Link
              href={`/products/${productSlug}`}
              className="hover:text-primary focus-visible:outline-primary inline-flex min-h-11 items-center gap-3 text-xs font-medium text-zinc-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <CmsText>View specifications</CmsText>
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </Link>
            <button
              type="button"
              onClick={onAskAboutThis}
              aria-label={`Enquire about ${product.title}`}
              className="hover:text-primary hover:decoration-primary focus-visible:outline-primary min-h-11 text-xs text-zinc-500 underline decoration-zinc-300 underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <CmsText>Enquire</CmsText>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
