"use client";

import { CmsText, CmsLink as Link } from "@/components/cms/content";
import React, { useEffect, useState } from "react";

import { usePathname } from "next/navigation";
import { ContentImage as Image } from "@/components/ui/content-image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight, Factory, ChevronRight } from "lucide-react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { siteConfig } from "@/config/site";
import { useProductCatalog } from "@/components/products/catalog-provider";
import { industries } from "@/config/industries";
import { slugify } from "@/config/applications";

type ProductPreview = {
  label: string;
  href: string;
  image?: string;
  description?: string;
};

const DEFAULT_PREVIEW: ProductPreview = {
  label: "Desiccant Dehumidifier",
  href: "/products/desiccant-dehumidifiers",
  image: "/products/5.png",
  description:
    "Ultra-low dew point rotor systems for pharma, dry rooms & battery production.",
};

export function Header() {
  const { navigation, products } = useProductCatalog();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeIndustrySlug, setActiveIndustrySlug] =
    useState<string>("food-processing");
  const [activePreview, setActivePreview] =
    useState<ProductPreview>(DEFAULT_PREVIEW);
  const previewProduct =
    products.find(
      (product) => `/products/${product.slug}` === activePreview.href,
    ) ?? products[0];
  const productPreview: ProductPreview = previewProduct
    ? {
        label: previewProduct.title,
        href: `/products/${previewProduct.slug}`,
        image: previewProduct.image,
        description: previewProduct.description,
      }
    : { label: "Explore products", href: "/products" };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-primary-dark/85 h-[60px] border-white/10 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur-xl md:h-[64px]"
          : "bg-primary-dark h-(--site-header-height) border-white/[0.08]"
      }`}
    >
      <div className="relative mx-auto flex h-full w-full max-w-[1800px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8 2xl:gap-10 2xl:px-12">
        {/* Logo */}
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="flex shrink-0 items-center rounded-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
        >
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={130}
            height={28}
            priority
            style={{ width: "auto" }}
            className={`w-auto transition-all duration-300 ${
              scrolled ? "h-[22px] md:h-6" : "h-[26px] md:h-7"
            }`}
          />
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredNav(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setHoveredNav(null);
          }}
          onClick={(event) => {
            if (
              event.target instanceof Element &&
              event.target.closest("a[href]")
            )
              setHoveredNav(null);
          }}
          className="hidden h-full min-w-0 flex-1 items-center justify-center gap-1 xl:flex"
        >
          {navigation.map((item) => {
            const children = item.children;

            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`) ||
                  children?.some((child) => pathname === child.href) ||
                  (item.href === "/industries" &&
                    pathname.startsWith("/applications/"));

            const isProducts = item.label === "Products";
            const isIndustries = item.label === "Industries & Applications";
            const isMega = isProducts || isIndustries;

            const link = (
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                aria-expanded={children ? hoveredNav === item.label : undefined}
                onMouseEnter={() => setHoveredNav(item.label)}
                onFocus={() => setHoveredNav(item.label)}
                className={`relative inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white 2xl:px-4 2xl:text-sm ${
                  isActive || hoveredNav === item.label
                    ? "text-white"
                    : "text-white/65"
                }`}
              >
                {/* Sliding hover pill */}
                {hoveredNav === item.label && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full bg-white/[0.08]"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
                {/* Active dot */}
                {isActive && (
                  <span className="bg-primary-light absolute bottom-1 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full" />
                )}
                <span className="relative">
                  <CmsText>{item.label}</CmsText>
                </span>
                {children && (
                  <ChevronDown
                    aria-hidden="true"
                    className={`relative h-3 w-3 shrink-0 transition-transform duration-200 ${
                      hoveredNav === item.label
                        ? "rotate-180 opacity-100"
                        : "opacity-50"
                    }`}
                  />
                )}
              </Link>
            );

            if (!children) return <div key={item.label}>{link}</div>;

            return (
              <div
                key={item.label}
                className={`group flex h-full items-center ${isMega ? "" : "relative"}`}
              >
                {link}

                {/* Dropdown wrapper: pt bridges the hover gap */}
                <div
                  className={`absolute top-full left-1/2 z-50 -translate-x-1/2 pt-2 transition-[opacity,translate,visibility] duration-200 ease-out ${
                    hoveredNav === item.label
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-2 opacity-0"
                  }`}
                >
                  <div
                    className={`max-h-[calc(100dvh-100px)] max-w-[calc(100vw-48px)] overflow-hidden overflow-y-auto rounded-2xl bg-white text-zinc-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/5 ${
                      isProducts
                        ? "w-[860px]"
                        : isIndustries
                          ? "w-[980px]"
                          : "w-[250px]"
                    }`}
                  >
                    {isProducts ? (
                      <ProductsMenu
                        items={children}
                        preview={productPreview}
                        onPreview={setActivePreview}
                        allHref={item.href}
                      />
                    ) : isIndustries ? (
                      <IndustriesMenu
                        activeSlug={activeIndustrySlug}
                        onActive={setActiveIndustrySlug}
                        allHref={item.href}
                      />
                    ) : (
                      <div className="flex flex-col gap-0.5 p-2">
                        {children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className={`group/item flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-colors hover:bg-zinc-100 ${
                              pathname === child.href
                                ? "text-primary"
                                : "text-zinc-700 hover:text-zinc-900"
                            }`}
                          >
                            <span>{child.label}</span>
                            <ArrowRight className="text-primary h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Right cluster */}
        <div className="hidden shrink-0 items-center gap-4 xl:flex 2xl:gap-5">
          <div className="border-r border-white/15 pr-4 2xl:pr-5">
            <LanguageSwitcher />
          </div>
          <Link
            href="/contact"
            className="group/contact text-primary-dark inline-flex h-10 items-center gap-2 rounded-full bg-white pr-2 pl-5 text-[13px] font-semibold whitespace-nowrap shadow-sm transition-all hover:bg-emerald-50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <CmsText>Get in touch</CmsText>
            <span className="bg-primary-dark flex h-6 w-6 items-center justify-center rounded-full text-white transition-transform duration-200 group-hover/contact:translate-x-0.5">
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

/* ---------- Products mega menu ---------- */

function ProductsMenu({
  items,
  preview,
  onPreview,
  allHref,
}: {
  items: readonly ProductPreview[];
  preview: ProductPreview;
  onPreview: (p: ProductPreview) => void;
  allHref: string;
}) {
  return (
    <div>
      <div className="grid grid-cols-12 gap-5 p-5">
        <div className="col-span-9">
          <p className="mb-2 px-2 text-xs font-semibold text-zinc-400">
            <CmsText>Equipment & systems</CmsText>
          </p>
          <div className="grid grid-cols-2 gap-1">
            {items.map((child) => {
              const isPreviewed = preview.href === child.href;
              return (
                <Link
                  key={child.label}
                  href={child.href}
                  onMouseEnter={() =>
                    onPreview({
                      label: child.label,
                      href: child.href,
                      image: child.image,
                      description:
                        child.description ??
                        "Custom engineered air treatment system.",
                    })
                  }
                  className={`group/item flex items-center justify-between rounded-xl p-2 transition-colors ${
                    isPreviewed ? "bg-zinc-100" : "hover:bg-zinc-100"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white p-1 transition-colors group-hover/item:border-zinc-300">
                      {child.image ? (
                        <Image
                          src={child.image}
                          alt=""
                          width={32}
                          height={32}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <Factory
                          className="text-primary h-4 w-4"
                          strokeWidth={1.5}
                        />
                      )}
                    </div>
                    <span className="line-clamp-2 text-[13px] leading-snug font-semibold text-zinc-800">
                      {child.label}
                    </span>
                  </div>
                  <ArrowRight className="text-primary ml-1 h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Showcase */}
        <Link
          href={preview.href}
          className="group/showcase relative col-span-3 flex flex-col overflow-hidden rounded-xl bg-zinc-50 p-4 ring-1 ring-zinc-200 transition-shadow hover:shadow-md"
        >
          <div className="from-primary/15 pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,_var(--tw-gradient-stops))] via-transparent to-transparent" />
          <div className="relative flex h-40 w-full items-center justify-center">
            <AnimatePresence mode="wait">
              {preview.image && (
                <motion.div
                  key={preview.label}
                  initial={{ opacity: 0, scale: 0.92, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={preview.image}
                    alt={preview.label}
                    fill
                    sizes="200px"
                    className="object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.18)]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="relative mt-3 border-t border-zinc-200 pt-3">
            <h4 className="line-clamp-1 text-sm font-bold text-zinc-900">
              <CmsText>{preview.label}</CmsText>
            </h4>
            {preview.description && (
              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-zinc-500">
                <CmsText>{preview.description}</CmsText>
              </p>
            )}
          </div>
        </Link>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-7 py-3">
        <p className="text-xs text-zinc-500">
          <CmsText>
            Not sure which system fits? Our engineers can size it for you.
          </CmsText>
        </p>
        <Link
          href={allHref}
          className="text-primary hover:text-primary-hover flex items-center gap-1 text-xs font-semibold"
        >
          <CmsText>View all products</CmsText>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

/* ---------- Industries mega menu ---------- */

function IndustriesMenu({
  activeSlug,
  onActive,
  allHref,
}: {
  activeSlug: string;
  onActive: (slug: string) => void;
  allHref: string;
}) {
  const activeInd =
    industries.find((i) => i.slug === activeSlug) || industries[0];

  return (
    <div>
      <div className="grid grid-cols-12">
        {/* Industries list */}
        <div className="col-span-4 border-r border-zinc-200/80 bg-zinc-50 p-2.5">
          <p className="mb-2 px-3 pt-1 text-xs font-semibold text-zinc-400">
            <CmsText>Industries</CmsText>
          </p>
          <div className="custom-scrollbar flex max-h-[420px] flex-col gap-0.5 overflow-y-auto pr-1">
            {industries.map((ind) => {
              const isActive = ind.slug === activeSlug;
              return (
                <button
                  key={ind.slug}
                  type="button"
                  onMouseEnter={() => onActive(ind.slug)}
                  onFocus={() => onActive(ind.slug)}
                  onClick={() => onActive(ind.slug)}
                  className={`group/ind relative flex items-center justify-between rounded-xl px-3 py-2 text-left transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-zinc-700 hover:bg-zinc-200/60 hover:text-zinc-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="industry-active"
                      className="bg-primary absolute inset-0 rounded-xl shadow-sm"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 40,
                      }}
                    />
                  )}
                  <span className="relative truncate text-[13px] font-medium">
                    <CmsText>{ind.title}</CmsText>
                  </span>
                  <ChevronRight
                    className={`relative h-3.5 w-3.5 shrink-0 transition-opacity ${
                      isActive
                        ? "text-white"
                        : "text-zinc-400 opacity-0 group-hover/ind:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Applications */}
        <div className="col-span-8 p-5">
          <div className="mb-3 flex items-baseline justify-between border-b border-zinc-100 pb-3">
            <h3 className="text-base font-bold text-zinc-900">
              <CmsText>{activeInd.title}</CmsText>
              <span className="ml-2 text-xs font-medium text-zinc-400">
                {activeInd.subApplications.length}
                <CmsText> applications</CmsText>
              </span>
            </h3>
            <Link
              href={`/industries#${activeInd.slug}`}
              className="text-primary hover:text-primary-hover flex items-center gap-1 text-xs font-semibold"
            >
              <CmsText>View all</CmsText>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="custom-scrollbar grid max-h-[340px] grid-cols-2 gap-x-4 gap-y-0.5 overflow-y-auto pr-1">
            {activeInd.subApplications.map((subApp, idx) => (
              <Link
                key={idx}
                href={`/applications/${slugify(subApp)}`}
                className="group/link hover:text-primary hover:bg-primary/5 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-zinc-600 transition-colors"
              >
                <span className="group-hover/link:bg-primary h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300 transition-colors" />
                <span className="line-clamp-2 leading-snug">
                  <CmsText>{subApp}</CmsText>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-7 py-3">
        <p className="text-xs text-zinc-500">
          <CmsText>
            Don&apos;t see your industry? We build custom systems.
          </CmsText>
        </p>
        <Link
          href={allHref}
          className="text-primary hover:text-primary-hover flex items-center gap-1 text-xs font-semibold"
        >
          <CmsText>Browse all industries</CmsText>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
