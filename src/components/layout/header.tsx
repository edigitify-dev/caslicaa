"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { siteConfig } from "@/config/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-primary-dark/95 backdrop-blur-md border-b border-white/5 shadow-sm py-3" : "bg-primary-dark border-b border-transparent py-4"}`}>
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
            const children = "children" in item ? item.children : undefined;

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

            return (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 text-sm font-bold text-zinc-300 transition-colors hover:text-white"
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-180" />
                </Link>

                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 -translate-y-1">
                  <div className="min-w-[220px] rounded-2xl border border-white/10 bg-primary-dark/95 p-2 shadow-2xl shadow-black/30 backdrop-blur-md">
                    {children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <Link href="#contact" className="px-6 py-2.5 rounded-full bg-primary text-white text-sm font-bold shadow-sm transition-all hover:bg-primary-hover hover:shadow-md">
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
