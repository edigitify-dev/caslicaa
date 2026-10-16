"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { DealerModal } from "@/components/layout/dealer-modal";
import { siteConfig } from "@/config/site";

export function Footer() {
  const [isDealerModalOpen, setIsDealerModalOpen] = useState(false);

  return (
    <>
      <footer className="relative bg-primary-dark border-t border-white/10 overflow-hidden pt-16 pb-8 md:pt-20">
        <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 md:pb-16">

            {/* Brand Column */}
            <div className="lg:col-span-4 flex flex-col items-start">
              <Link href="/" className="mb-5 shrink-0">
                <Image
                  src="/logo.png"
                  alt={siteConfig.name}
                  width={176}
                  height={37}
                  className="h-8 w-auto"
                />
              </Link>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mb-6">
                {siteConfig.description}
              </p>
              <div className="flex items-center gap-3">
                {/* Social placeholders */}
                <div className="h-9 w-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-zinc-300 hover:text-white hover:border-primary-light/40 hover:bg-primary-light/10 transition-all cursor-pointer">
                  In
                </div>
                <div className="h-9 w-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-zinc-300 hover:text-white hover:border-primary-light/40 hover:bg-primary-light/10 transition-all cursor-pointer">
                  Tw
                </div>
              </div>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div>
                <h4 className="text-white text-sm font-bold mb-5">Products</h4>
                <ul className="space-y-3 flex flex-col">
                  {[
                    { label: "Desiccant Dehumidifiers", href: "/products/desiccant-dehumidifiers" },
                    { label: "Refrigerant Dehumidifier", href: "/products/refrigerant-dehumidifier" },
                    { label: "FBD-AirMaXX AHU", href: "/products/fbd-airmaxx-ahu-process" },
                    { label: "Steam Humidifier", href: "/products/steam-humidifier" },
                    { label: "Air Handling Units", href: "/products/air-handling-units" },
                    { label: "VOC Abatement System", href: "/products/voc-abatement-system" },
                    { label: "View All Products", href: "/products" },
                  ].map((link) => (
                    <Link key={link.label} href={link.href} className="text-sm text-zinc-400 hover:text-primary-light transition-colors font-medium w-fit">
                      {link.label}
                    </Link>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-white text-sm font-bold mb-5">Company</h4>
                <ul className="space-y-3 flex flex-col">
                  {[
                    { label: "About Us", href: "/about" },
                    { label: "Blog", href: "/blog" },
                    { label: "Sustainability", href: "/sustainability" },
                    { label: "Our Facility", href: "/about#facility" },
                    { label: "Careers", href: "/careers" },
                    { label: "Contact", href: "/contact" },
                  ].map((link) => (
                    <Link key={link.label} href={link.href} className="text-sm text-zinc-400 hover:text-primary-light transition-colors font-medium w-fit">
                      {link.label}
                    </Link>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-white text-sm font-bold mb-5">Partner With Us</h4>
                <ul className="space-y-3 flex flex-col">
                  <button
                    onClick={() => setIsDealerModalOpen(true)}
                    className="text-sm text-zinc-400 hover:text-primary-light transition-colors font-medium text-left w-fit"
                  >
                    Become a Dealer
                  </button>
                  <Link
                    href="/csr"
                    className="text-sm text-zinc-400 hover:text-primary-light transition-colors font-medium w-fit"
                  >
                    Community & CSR
                  </Link>
                </ul>
              </div>

              <div>
                <h4 className="text-white text-sm font-bold mb-5">Contact</h4>
                <address className="not-italic flex flex-col space-y-3 text-sm text-zinc-400 font-medium">
                  <span className="text-white/80">{siteConfig.location}</span>
                  <a href="mailto:info@casilica.com" className="hover:text-primary-light transition-colors">
                    info@casilica.com
                  </a>
                  <a href="tel:+911234567890" className="hover:text-primary-light transition-colors">
                    +91 123 456 7890
                  </a>
                </address>
              </div>
            </div>

          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-white/10 text-xs font-medium text-zinc-500">
            <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>

        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      </footer>

      {/* Dealer Partnership Modal */}
      <DealerModal
        isOpen={isDealerModalOpen}
        onClose={() => setIsDealerModalOpen(false)}
      />
    </>
  );
}
