"use client";

import { CmsText, CmsLink as Link } from "@/components/cms/content";
import { Fragment, useMemo, useState } from "react";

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

// Cards show full-bleed studio photos. If a product image is a transparent
// cut-out that gets cropped, add its path here to show it uncropped instead.
const CONTAIN_IMAGES = new Set<string>([]);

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

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      "Show All": siteConfig.products.length,
    };
    for (const product of siteConfig.products) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const resetFilters = () => {
    setActive("Show All");
    setQuery("");
  };

  return (
    <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-16 xl:px-20">
      {/* Heading + search */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <h2
            id="catalogue-heading"
            className="text-4xl font-semibold tracking-[-0.045em] text-zinc-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]"
          >
            <CmsText>Explore our engineering.</CmsText>
          </h2>
          <p className="mt-3 max-w-lg text-base leading-7 text-zinc-500">
            <CmsText>
              Nine product lines. Each built to solve a specific air challenge.
            </CmsText>
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Find a product"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="focus:border-primary/40 focus:ring-primary/15 h-12 w-full rounded-full border border-zinc-200/80 bg-white pr-11 pl-12 text-sm text-zinc-800 shadow-[0_10px_30px_-14px_rgba(21,45,38,0.28)] transition-all outline-none placeholder:text-zinc-400 focus:ring-4 focus-visible:outline-none [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="hover:text-primary focus-visible:outline-primary absolute top-1/2 right-1.5 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 focus-visible:outline-2"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category tabs */}
      <div
        role="group"
        aria-label="Filter products by category"
        className="scrollbar-hide -mx-5 mt-9 flex overflow-x-auto border-b border-zinc-200 px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:justify-between lg:overflow-visible lg:px-0"
      >
        {siteConfig.productCategories.map((category, index) => {
          const isActive = active === category;
          return (
            <Fragment key={category}>
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="my-auto h-4 w-px shrink-0 bg-zinc-200"
                />
              )}
              <button
                type="button"
                aria-pressed={isActive}
                aria-controls="product-results"
                onClick={() => setActive(category)}
                className={`focus-visible:outline-primary relative inline-flex min-h-12 shrink-0 items-center gap-2.5 px-4 py-3 text-[13px] whitespace-nowrap transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full after:bg-[#152d26] after:transition-opacity focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
                  isActive
                    ? "font-semibold text-zinc-900 after:opacity-100"
                    : "text-zinc-600 after:opacity-0 hover:text-zinc-900"
                }`}
              >
                <span>
                  <CmsText>
                    {category === "Show All" ? "All products" : category}
                  </CmsText>
                </span>
                <span
                  aria-hidden="true"
                  className={`flex size-5 items-center justify-center rounded-full text-[10px] leading-none tabular-nums ${
                    isActive
                      ? "bg-zinc-200 text-zinc-800"
                      : "bg-zinc-100 text-zinc-500"
                  }`}
                >
                  {categoryCounts[category] ?? 0}
                </span>
              </button>
            </Fragment>
          );
        })}
      </div>

      {/* Results */}
      <div id="product-results" className="min-w-0">
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-5 gap-y-1 pt-6 pb-4">
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-sm text-zinc-500"
          >
            <span className="font-semibold text-zinc-900">
              {String(filtered.length).padStart(2, "0")}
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
              className="text-primary focus-visible:outline-primary hover:bg-primary/5 inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <CmsText>Reset filters</CmsText>
              <X aria-hidden="true" className="size-3.5" />
            </button>
          ) : (
            <span className="hidden text-xs text-zinc-400 sm:block">
              <CmsText>Designed around your process.</CmsText>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.title}
              product={product}
              onAskAboutThis={() => openEnquiry(product.title)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-3xl border border-dashed border-zinc-300 bg-zinc-50/60 px-6 py-20 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-white text-zinc-400 shadow-sm ring-1 ring-zinc-200">
              <Search aria-hidden="true" className="size-5" />
            </div>
            <h3 className="mt-5 text-xl font-medium tracking-tight text-zinc-800">
              <CmsText>No matching products</CmsText>
            </h3>
            <p className="mt-2 text-sm text-zinc-500">
              <CmsText>
                Try another search or explore the full collection.
              </CmsText>
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-primary hover:bg-primary-dark focus-visible:outline-primary mt-6 inline-flex min-h-11 items-center gap-3 rounded-full px-6 text-sm font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <CmsText>View all products</CmsText>
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* Closing call to action */}
      {/* <div className="relative isolate mt-20 overflow-hidden rounded-[28px] bg-[#152d26] px-6 py-12 text-white sm:px-10 md:mt-28 md:px-14 md:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(255 255 255 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 70% 100% at 100% 0%, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 100% at 100% 0%, black 20%, transparent 75%)",
          }}
        />
        <div
          aria-hidden="true"
          className="bg-primary/30 pointer-events-none absolute -right-24 -bottom-24 -z-10 size-80 rounded-full blur-3xl"
        />

        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center md:gap-14">
          <div>
            <p className="text-sm font-medium text-white/60">
              <CmsText>A conversation with our engineers</CmsText>
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl leading-[1.1] font-medium tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
              <CmsText>Your process deserves the right system.</CmsText>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
              <CmsText>
                Share your humidity target, airflow, and space. We’ll help you
                specify the equipment around it.
              </CmsText>
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEnquiry()}
            className="group inline-flex min-h-14 items-center justify-center gap-5 justify-self-start rounded-full bg-white py-3 pr-3 pl-7 text-sm font-medium text-[#152d26] transition-all hover:bg-[#eef3ec] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <CmsText>Discuss your project</CmsText>
            <span className="bg-primary flex size-9 items-center justify-center rounded-full text-white transition-transform duration-300 motion-safe:group-hover:rotate-45">
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </button>
        </div>
      </div> */}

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
  onAskAboutThis,
}: {
  product: CatalogProduct;
  onAskAboutThis: () => void;
}) {
  const productSlug = getProductSlug(product.title);
  const contain = CONTAIN_IMAGES.has(product.image);

  return (
    <article className="group flex min-w-0 flex-col rounded-2xl border border-zinc-100 bg-white p-2 shadow-[0_4px_24px_-10px_rgba(21,45,38,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-26px_rgba(21,45,38,0.4)]">
      <Link
        href={`/products/${productSlug}`}
        aria-label={`Explore ${product.title}`}
        className="focus-visible:outline-primary relative block aspect-[4/3] overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_50%_35%,#ffffff_0%,#eef1ea_75%)] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div
          className={`absolute transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03] ${
            contain ? "inset-x-[9%] inset-y-[12%]" : "inset-0"
          }`}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            className={contain ? "object-contain" : "object-cover"}
            sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, (max-width: 1599px) 28vw, 450px"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col px-3.5 pt-5 pb-3">
        <h3 className="text-[17px] leading-[1.3] font-medium tracking-[-0.02em] text-zinc-900 xl:text-[18px]">
          <Link
            href={`/products/${productSlug}`}
            className="hover:text-primary focus-visible:outline-primary rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <CmsText>{displayTitles[productSlug] ?? product.title}</CmsText>
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[13px] leading-[1.65] text-zinc-500">
          <CmsText>{product.description}</CmsText>
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <Link
            href={`/products/${productSlug}`}
            className="focus-visible:outline-primary inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[#d6e3db] bg-[#f1f6f3] py-2 pr-4 pl-5 text-[13px] font-medium text-zinc-800 transition-colors hover:border-[#152d26] hover:bg-[#152d26] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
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
            className="hover:text-primary focus-visible:outline-primary inline-flex min-h-11 items-center gap-1.5 rounded px-2 text-[13px] text-zinc-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span className="underline decoration-zinc-300 underline-offset-4 group-hover:decoration-current">
              <CmsText>Enquire</CmsText>
            </span>
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
