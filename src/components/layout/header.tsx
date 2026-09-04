"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight, Droplets, Layers } from "lucide-react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { siteConfig } from "@/config/site";

type ProductPreview = {
  label: string;
  href: string;
  image?: string;
  description?: string;
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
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
      <div className="mx-auto flex w-full max-w-[1800px] items-center justify-between px-6 md:px-12 lg:px-24">
        <Link href="/" className="shrink-0 flex items-center gap-3">
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={130}
            height={28}
            priority
            className="h-6 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.map((item) => {
            const children = "children" in item ? (item.children as readonly any[]) : undefined;

            if (!children) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-bold text-zinc-300 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              );
            }

            const isProducts = item.label === "Products";

            return (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1.5 text-sm font-bold text-zinc-300 transition-colors hover:text-white py-1"
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-300 group-hover:rotate-180 group-hover:text-white" />
                </Link>

                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2.5 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 -translate-y-1">
                  {/* SOLID DROPDOWN CONTAINER */}
                  <div
                    className={`overflow-hidden rounded-2xl border border-white/10 bg-primary-dark shadow-2xl shadow-black/80 ${
                      isProducts ? "w-[840px]" : "w-[260px]"
                    }`}
                  >
                    {isProducts ? (
                      <div>
                        {/* Mega Menu Grid */}
                        <div className="grid grid-cols-12 gap-5 p-5">
                          {/* Column 1: Desiccant Dehumidifiers with Sub-series */}
                          <div className="col-span-4 flex flex-col gap-3 rounded-xl border border-white/10 bg-black/25 p-3.5 shadow-inner">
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
                                    className="group/des flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-primary-light transition-colors hover:text-white"
                                  >
                                    <span className="flex items-center gap-2">
                                      {c.image && (
                                        <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-black/40 border border-white/10 p-0.5">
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
                                    <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover/des:opacity-100 group-hover/des:translate-x-0.5" />
                                  </Link>

                                  <div className="flex flex-col gap-1 pl-2 border-l-2 border-primary-light/30 ml-1">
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
                                        className="group/sub flex items-center gap-2 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-300 transition-all hover:bg-white/10 hover:text-white"
                                      >
                                        <span className="h-1.5 w-1.5 rounded-full bg-primary-light/60 transition-colors group-hover/sub:bg-primary-light shrink-0" />
                                        <span className="line-clamp-1">{sub.label}</span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              ))}
                          </div>

                          {/* Column 2: Other Equipment Lines with Product Thumbnails */}
                          <div className="col-span-5 grid grid-cols-1 gap-1">
                            <div className="mb-1 text-[10px] font-black uppercase tracking-widest text-primary-light/80 px-2">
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
                                  className="group/item flex items-center justify-between rounded-xl p-2 text-xs font-semibold text-zinc-200 transition-all hover:bg-white/10 hover:text-white"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    {child.image ? (
                                      <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/40 border border-white/10 p-1 group-hover/item:border-primary-light/40 group-hover/item:scale-105 transition-all">
                                        <Image
                                          src={child.image}
                                          alt={child.label}
                                          width={28}
                                          height={28}
                                          className="h-full w-full object-contain"
                                        />
                                      </div>
                                    ) : (
                                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10">
                                        <Layers className="h-4 w-4 text-primary-light" />
                                      </div>
                                    )}
                                    <span className="line-clamp-1 text-[11px] font-bold">{child.label}</span>
                                  </div>
                                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary-light opacity-0 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0.5 ml-1" />
                                </Link>
                              ))}
                          </div>

                          {/* Column 3: High-End Equipment Showcase Studio */}
                          <Link
                            href={activePreview.href}
                            className="group/showcase col-span-3 relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-black/40 via-black/25 to-black/40 p-4 transition-all duration-300 hover:border-primary-light/40"
                          >
                            {/* Studio Lighting Background */}
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_var(--tw-gradient-stops))] from-primary-light/15 via-transparent to-transparent opacity-80 transition-opacity group-hover/showcase:opacity-100" />

                            {/* Top Subtle Label */}
                            <div className="relative z-10 flex items-center justify-between w-full border-b border-white/10 pb-2">
                              <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary-light/90">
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
                                      className="object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.85)]"
                                    />
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>

                            {/* Bottom Title & Specs */}
                            <div className="relative z-10 w-full text-left pt-2 border-t border-white/10">
                              <h4 className="line-clamp-1 text-xs font-extrabold text-white tracking-tight group-hover/showcase:text-primary-light transition-colors">
                                {activePreview.label}
                              </h4>
                              {activePreview.description && (
                                <p className="mt-0.5 line-clamp-2 text-[10px] text-zinc-300 font-medium leading-relaxed">
                                  {activePreview.description}
                                </p>
                              )}
                            </div>
                          </Link>
                        </div>
                      </div>
                    ) : (
                      /* Standard Dropdown (About Us, Innovation) */
                      <div className="p-2 flex flex-col gap-0.5">
                        {children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="group/item flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold text-zinc-200 transition-all hover:bg-white/10 hover:text-white"
                          >
                            <span>{child.label}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-primary-light opacity-0 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0.5" />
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

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/contact"
            className="px-6 py-2.5 rounded-full bg-primary text-white text-sm font-bold shadow-sm transition-all hover:bg-primary-hover hover:shadow-md"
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
