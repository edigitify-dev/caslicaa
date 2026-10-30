"use client";

import {
  CmsText,
  CmsAnchor,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";
import { useState } from "react";

import { DealerModal } from "@/components/layout/dealer-modal";
import { siteConfig } from "@/config/site";

export function Footer() {
  const [isDealerModalOpen, setIsDealerModalOpen] = useState(false);

  return (
    <>
      <footer className="bg-primary-dark relative overflow-hidden border-t border-white/10 pt-16 pb-8 md:pt-20">
        <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-2 md:pb-16 lg:grid-cols-12 lg:gap-8">
            {/* Brand Column */}
            <div className="flex flex-col items-start lg:col-span-4">
              <Link href="/" className="mb-5 shrink-0">
                <Image
                  src="/logo.png"
                  alt={siteConfig.name}
                  width={176}
                  height={37}
                  className="h-8 w-auto"
                />
              </Link>
              <p className="mb-6 max-w-xs text-sm leading-relaxed text-zinc-400">
                <CmsText>{siteConfig.description}</CmsText>
              </p>
              <div className="flex items-center gap-3">
                {/* Social placeholders */}
                <div className="hover:border-primary-light/40 hover:bg-primary-light/10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-bold text-zinc-300 transition-all hover:text-white">
                  <CmsText>In</CmsText>
                </div>
                <div className="hover:border-primary-light/40 hover:bg-primary-light/10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-bold text-zinc-300 transition-all hover:text-white">
                  <CmsText>Tw</CmsText>
                </div>
              </div>
            </div>

            {/* Links Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
              <div>
                <h4 className="mb-5 text-sm font-bold text-white">
                  <CmsText>Products</CmsText>
                </h4>
                <ul className="flex flex-col space-y-3">
                  {[
                    {
                      label: "Desiccant Dehumidifiers",
                      href: "/products/desiccant-dehumidifiers",
                    },
                    {
                      label: "Refrigerant Dehumidifier",
                      href: "/products/refrigerant-dehumidifier",
                    },
                    {
                      label: "FBD-AirMaXX AHU",
                      href: "/products/fbd-airmaxx-ahu-process",
                    },
                    {
                      label: "Steam Humidifier",
                      href: "/products/steam-humidifier",
                    },
                    {
                      label: "Air Handling Units",
                      href: "/products/air-handling-units",
                    },
                    {
                      label: "VOC Abatement System",
                      href: "/products/voc-abatement-system",
                    },
                    { label: "View All Products", href: "/products" },
                  ].map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="hover:text-primary-light w-fit text-sm font-medium text-zinc-400 transition-colors"
                    >
                      <CmsText>{link.label}</CmsText>
                    </Link>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-5 text-sm font-bold text-white">
                  <CmsText>Company</CmsText>
                </h4>
                <ul className="flex flex-col space-y-3">
                  {[
                    { label: "About Us", href: "/about" },
                    { label: "Blog", href: "/blog" },
                    { label: "Sustainability", href: "/sustainability" },
                    { label: "Our Facility", href: "/about#facility" },
                    { label: "Gallery", href: "/gallery" },
                    { label: "Careers", href: "/careers" },
                    { label: "Contact", href: "/contact" },
                  ].map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="hover:text-primary-light w-fit text-sm font-medium text-zinc-400 transition-colors"
                    >
                      <CmsText>{link.label}</CmsText>
                    </Link>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-5 text-sm font-bold text-white">
                  <CmsText>Partner With Us</CmsText>
                </h4>
                <ul className="flex flex-col space-y-3">
                  <button
                    onClick={() => setIsDealerModalOpen(true)}
                    className="hover:text-primary-light w-fit text-left text-sm font-medium text-zinc-400 transition-colors"
                  >
                    <CmsText>Become a Dealer</CmsText>
                  </button>
                  <Link
                    href="/csr"
                    className="hover:text-primary-light w-fit text-sm font-medium text-zinc-400 transition-colors"
                  >
                    <CmsText>Community & CSR</CmsText>
                  </Link>
                </ul>
              </div>

              <div>
                <h4 className="mb-5 text-sm font-bold text-white">
                  <CmsText>Contact</CmsText>
                </h4>
                <address className="flex flex-col space-y-3 text-sm font-medium text-zinc-400 not-italic">
                  <span className="text-white/80">
                    <CmsText>{siteConfig.location}</CmsText>
                  </span>
                  <CmsAnchor
                    href="mailto:info@casilica.com"
                    className="hover:text-primary-light transition-colors"
                  >
                    <CmsText>info@casilica.com</CmsText>
                  </CmsAnchor>
                  <CmsAnchor
                    href="tel:+911234567890"
                    className="hover:text-primary-light transition-colors"
                  >
                    <CmsText>+91 123 456 7890</CmsText>
                  </CmsAnchor>
                </address>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between border-t border-white/10 pt-6 text-xs font-medium text-zinc-500 md:flex-row">
            <p>
              <CmsText>&copy; </CmsText>
              {new Date().getFullYear()} <CmsText>{siteConfig.name}</CmsText>
              <CmsText>. All rights reserved.</CmsText>
            </p>
            <div className="mt-4 flex items-center gap-6 md:mt-0">
              <Link href="#" className="transition-colors hover:text-white">
                <CmsText>Privacy Policy</CmsText>
              </Link>
              <Link href="#" className="transition-colors hover:text-white">
                <CmsText>Terms of Service</CmsText>
              </Link>
            </div>
          </div>
        </div>

        {/* Background Decor */}
        <div className="bg-primary/10 pointer-events-none absolute top-0 right-0 h-[400px] w-[400px] rounded-full blur-[120px]" />
      </footer>

      {/* Dealer Partnership Modal */}
      <DealerModal
        isOpen={isDealerModalOpen}
        onClose={() => setIsDealerModalOpen(false)}
      />
    </>
  );
}
