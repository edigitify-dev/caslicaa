"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight, Factory, ChevronRight } from "lucide-react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { siteConfig } from "@/config/site";
import { industries } from "@/config/industries";
import { slugify } from "@/config/applications";

type ProductPreview = {
  label: string;
  href: string;
  image?: string;
  description?: string;
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeIndustrySlug, setActiveIndustrySlug] = useState<string>("food-processing");
  const [activePreview, setActivePreview] = useState<ProductPreview>({
    label: "Desiccant Dehumidifier",
    href: "/products#desiccant",
    image: "/products/5 (1).png",
    description: "Ultra-low dew point rotor systems for pharma, dry rooms & battery production.",
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary-dark/95 backdrop-blur-md border-b border-white/5 shadow-sm py-3"
          : "bg-primary-dark border-b border-transparent py-4"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1850px] items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <Link href="/" className="shrink-0 flex items-center gap-3 mr-4">
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={130}
            height={28}
            priority
            className="h-6 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-3 lg:gap-5 xl:gap-7 md:flex">
          {siteConfig.nav.map((item) => {
            const children = "children" in item ? (item.children as readonly any[]) : undefined;

            if (!children) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-xs lg:text-sm font-bold text-zinc-300 transition-colors hover:text-white whitespace-nowrap"
                >
                  {item.label}
                </Link>
              );
            }

            const isProducts = item.label === "Products";
            const isIndustries = item.label === "Industries & Applications";

            return (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1.5 text-xs lg:text-sm font-bold text-zinc-300 transition-colors hover:text-white py-1 whitespace-nowrap"
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-300 group-hover:rotate-180 group-hover:text-white shrink-0" />
                </Link>

                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2.5 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 -translate-y-1">
                  {/* SOLID WHITE DROPDOWN CONTAINER FOR ALL NAV MENUS */}
                  <div
                    className={`overflow-hidden rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-2xl shadow-black/15 ${
                      isProducts ? "w-[840px]" : isIndustries ? "w-[980px]" : "w-[260px]"
                    }`}
                  >
                    {isProducts ? (
                      <div>
                        {/* Mega Menu Grid */}
                        <div className="grid grid-cols-12 gap-5 p-5 bg-white">
                          {/* Column 1: Desiccant Dehumidifiers with Sub-series */}
                          <div className="col-span-4 flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/80 p-3.5 shadow-inner">
                            {children
                              .filter(
                                (c) => "children" in c && Array.isArray(c.children) && c.children.length > 0
                              )
                              .map((c) => (
                                <div
                                  key={c.label}
                                  className="flex flex-col gap-2"
                                  onMouseEnter={() =>
                                    setActivePreview({
                                      label: c.label,
                                      href: c.href,
                                      image: c.image ?? "/products/5 (1).png",
                                      description: c.description ?? "Rotor-based moisture control system.",
                                    })
                                  }
                                >
                                  <Link
                                    href={c.href}
                                    className="group/des flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-primary hover:text-primary-hover transition-colors"
                                  >
                                    <span className="flex items-center gap-2">
                                      {c.image && (
                                        <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white border border-zinc-200 p-0.5 shadow-xs">
                                          <Image
                                            src={c.image}
                                            alt={c.label}
                                            width={24}
                                            height={24}
                                            className="h-full w-full object-contain"
                                          />
                                        </span>
                                      )}
                                      <span>{c.label}</span>
                                    </span>
                                    <ArrowRight className="h-3 w-3 text-primary opacity-0 transition-all group-hover/des:opacity-100 group-hover/des:translate-x-0.5" />
                                  </Link>

                                  <div className="flex flex-col gap-1 pl-2 border-l-2 border-primary/30 ml-1">
                                    {(c.children as readonly any[]).map((sub) => (
                                      <Link
                                        key={sub.label}
                                        href={sub.href}
                                        onMouseEnter={() =>
                                          setActivePreview({
                                            label: sub.label,
                                            href: sub.href,
                                            image: sub.image ?? "/products/5 (1).png",
                                            description: sub.description ?? "High precision engineered desiccant unit.",
                                          })
                                        }
                                        className="group/sub flex items-center gap-2 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-600 transition-all hover:bg-zinc-200/60 hover:text-zinc-900"
                                      >
                                        <span className="h-1.5 w-1.5 rounded-full bg-primary/60 transition-colors group-hover/sub:bg-primary shrink-0" />
                                        <span className="line-clamp-1">{sub.label}</span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              ))}
                          </div>

                          {/* Column 2: Other Equipment Lines with Product Thumbnails */}
                          <div className="col-span-5 grid grid-cols-1 gap-1">
                            <div className="mb-1 text-[10px] font-black uppercase tracking-widest text-zinc-400 px-2">
                              Equipment & Systems
                            </div>
                            {children
                              .filter(
                                (c) => !("children" in c && Array.isArray(c.children) && c.children.length > 0)
                              )
                              .map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  onMouseEnter={() =>
                                    setActivePreview({
                                      label: child.label,
                                      href: child.href,
                                      image: child.image,
                                      description: child.description ?? "Custom engineered air treatment system.",
                                    })
                                  }
                                  className="group/item flex items-center justify-between rounded-xl p-2 text-xs font-semibold text-zinc-700 transition-all hover:bg-zinc-100 hover:text-zinc-900"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    {child.image ? (
                                      <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-50 border border-zinc-200 p-1 group-hover/item:border-primary/40 group-hover/item:scale-105 transition-all">
                                        <Image
                                          src={child.image}
                                          alt={child.label}
                                          width={28}
                                          height={28}
                                          className="h-full w-full object-contain"
                                        />
                                      </div>
                                    ) : (
                                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-100 border border-zinc-200">
                                        <Factory className="h-4 w-4 text-primary" strokeWidth={1.5} />
                                      </div>
                                    )}
                                    <span className="line-clamp-1 text-[11px] font-bold text-zinc-800 group-hover/item:text-zinc-900">
                                      {child.label}
                                    </span>
                                  </div>
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary opacity-0 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 ml-1" />
                                </Link>
                              ))}
                          </div>

                          {/* Column 3: High-End Equipment Showcase Studio */}
                          <Link
                            href={activePreview.href}
                            className="group/showcase col-span-3 relative flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-b from-zinc-50 via-white to-zinc-50 p-4 transition-all duration-300 hover:border-primary/40 shadow-sm"
                          >
                            {/* Studio Lighting Background */}
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-80 transition-opacity group-hover/showcase:opacity-100" />

                            {/* Top Subtle Label */}
                            <div className="relative z-10 flex items-center justify-between w-full border-b border-zinc-200/80 pb-2">
                              <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
                                Equipment View
                              </span>
                            </div>

                            {/* Center Stage Floating Image */}
                            <div className="relative z-10 my-3 flex h-40 w-full items-center justify-center">
                              <AnimatePresence mode="wait">
                                {activePreview.image && (
                                  <motion.div
                                    key={activePreview.label}
                                    initial={{ opacity: 0, scale: 0.88, y: 4 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.88, y: -4 }}
                                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative h-full w-full transition-transform duration-500 group-hover/showcase:scale-105"
                                  >
                                    <Image
                                      src={activePreview.image}
                                      alt={activePreview.label}
                                      fill
                                      className="object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]"
                                    />
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>

                            {/* Bottom Title & Specs */}
                            <div className="relative z-10 w-full text-left pt-2 border-t border-zinc-200/80">
                              <h4 className="line-clamp-1 text-xs font-extrabold text-zinc-900 tracking-tight group-hover/showcase:text-primary transition-colors">
                                {activePreview.label}
                              </h4>
                              {activePreview.description && (
                                <p className="mt-0.5 line-clamp-2 text-[10px] text-zinc-500 font-medium leading-relaxed">
                                  {activePreview.description}
                                </p>
                              )}
                            </div>
                          </Link>
                        </div>
                      </div>
                    ) : isIndustries ? (
                      /* Mega Menu for Industries & Applications with White Background */
                      <div className="grid grid-cols-12 overflow-hidden rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-2xl shadow-black/15">
                        {/* Left Sidebar Column: Industries List */}
                        <div className="col-span-4 flex flex-col border-r border-zinc-200/80 bg-zinc-50/80 p-2.5">
                          <div className="mb-2 px-2.5 pt-1 text-[11px] font-extrabold uppercase tracking-wider text-zinc-400">
                            Industries
                          </div>

                          <div className="flex max-h-[460px] flex-col gap-0.5 overflow-y-auto pr-1 text-xs font-semibold custom-scrollbar">
                            {industries.map((ind) => {
                              const isActive = ind.slug === activeIndustrySlug;

                              return (
                                <button
                                  key={ind.slug}
                                  type="button"
                                  onMouseEnter={() => setActiveIndustrySlug(ind.slug)}
                                  onClick={() => setActiveIndustrySlug(ind.slug)}
                                  className={`group/ind flex items-center justify-between rounded-xl px-3 py-2 text-left transition-all duration-150 ${
                                    isActive
                                      ? "bg-primary text-white shadow-sm font-bold"
                                      : "text-zinc-700 hover:bg-zinc-200/60 hover:text-zinc-900 font-medium"
                                  }`}
                                >
                                  <span className="truncate text-[12.5px]">{ind.title}</span>
                                  <ChevronRight
                                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                                      isActive
                                        ? "translate-x-0.5 text-white"
                                        : "opacity-0 group-hover/ind:opacity-100 text-zinc-400"
                                    }`}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Right Content Pane: Application Links Breakdown */}
                        <div className="col-span-8 flex flex-col justify-between p-5 bg-white">
                          {(() => {
                            const activeInd =
                              industries.find((i) => i.slug === activeIndustrySlug) || industries[0];

                            return (
                              <div className="flex flex-col h-full justify-between gap-4">
                                <div className="flex flex-col gap-3">
                                  <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5">
                                    <h3 className="text-sm font-black text-zinc-900 tracking-tight flex items-center gap-2">
                                      <span>{activeInd.title}</span>
                                      <span className="text-[11px] font-medium text-zinc-400">
                                        ({activeInd.subApplications.length} Applications)
                                      </span>
                                    </h3>
                                    <Link
                                      href={`/industries#${activeInd.slug}`}
                                      className="text-xs font-bold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors"
                                    >
                                      <span>View All</span>
                                      <ArrowRight className="h-3 w-3" />
                                    </Link>
                                  </div>

                                  {/* Clean 2-column grid of application links */}
                                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
                                    {activeInd.subApplications.map((subApp, idx) => (
                                      <Link
                                        key={idx}
                                        href={`/applications/${slugify(subApp)}`}
                                        className="group/link flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium text-zinc-600 hover:text-primary hover:bg-primary/5 transition-colors"
                                      >
                                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 group-hover/link:bg-primary shrink-0 transition-colors" />
                                        <span className="line-clamp-2 leading-snug">{subApp}</span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    ) : (
                      /* Standard Dropdown (About Us, Innovation) — Pure White Background */
                      <div className="p-2 flex flex-col gap-0.5 bg-white">
                        {children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="group/item flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold text-zinc-700 transition-all hover:bg-zinc-100 hover:text-primary"
                          >
                            <span>{child.label}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-primary opacity-0 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0.5" />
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

        <div className="hidden md:flex items-center gap-4 shrink-0 ml-2">
          <Link
            href="/contact"
            className="shrink-0 whitespace-nowrap rounded-full bg-primary px-5 lg:px-6 py-2.5 text-xs lg:text-sm font-bold text-white shadow-sm transition-all hover:bg-primary-hover hover:shadow-md"
          >
            Get in Touch
          </Link>
        </div>
        <div className="md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
