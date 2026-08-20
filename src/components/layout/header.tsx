"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 md:px-12">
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
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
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
