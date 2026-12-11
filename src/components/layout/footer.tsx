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
import { useProductCatalog } from "@/components/products/catalog-provider";

export function Footer() {
  const { products } = useProductCatalog();
  const [isDealerModalOpen, setIsDealerModalOpen] = useState(false);

  return (
    <>
      <footer className="bg-primary-dark relative overflow-hidden border-t border-white/10 pt-16 pb-8 md:pt-20">
        <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-10 pb-12 md:gap-12 md:pb-16 xl:grid-cols-12 xl:gap-10">
            {/* Brand Column */}
            <div className="flex min-w-0 flex-col items-start border-b border-white/10 pb-8 sm:flex-row sm:justify-between sm:gap-10 xl:col-span-3 xl:flex-col xl:justify-start xl:gap-0 xl:border-b-0 xl:pb-0">
              <div className="max-w-xl xl:max-w-xs">
                <Link href="/" className="mb-5 inline-flex shrink-0">
                  <Image
                    src="/logo.png"
                    alt={siteConfig.name}
                    width={176}
                    height={37}
                    style={{ width: "auto" }}
                    className="h-8 w-auto"
                  />
                </Link>
                <p className="mb-6 text-sm leading-relaxed text-zinc-400 sm:mb-0 xl:mb-6">
                  <CmsText>{siteConfig.description}</CmsText>
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3 sm:pt-1 xl:pt-0">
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
            <div className="grid min-w-0 grid-cols-2 gap-x-8 gap-y-10 sm:gap-x-12 lg:grid-cols-[1.35fr_1fr_1fr_1.1fr] lg:gap-x-8 xl:col-span-9">
              <div className="min-w-0">
                <h4 className="mb-5 text-sm font-bold text-white">
                  <CmsText>Products</CmsText>
                </h4>
                <ul className="flex flex-col gap-2">
                  {[
                    ...products.slice(0, 6).map((product) => ({
                      label: product.title,
                      href: `/products/${product.slug}`,
                    })),
                    { label: "View All Products", href: "/products" },
                  ].map((link) => (
                    <li key={link.label} className="min-w-0">
                      <Link
                        href={link.href}
                        className="hover:text-primary-light inline-flex min-h-9 max-w-full items-center py-1 text-sm leading-6 font-medium break-words text-zinc-400 transition-colors"
                      >
                        <CmsText>{link.label}</CmsText>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0">
                <h4 className="mb-5 text-sm font-bold text-white">
                  <CmsText>Company</CmsText>
                </h4>
                <ul className="flex flex-col gap-2">
                  {[
                    { label: "About Us", href: "/about" },
                    { label: "Blog", href: "/blog" },
                    { label: "Sustainability", href: "/sustainability" },
                    { label: "Our Facility", href: "/about#facility" },
                    { label: "Gallery", href: "/gallery" },
                    { label: "Careers", href: "/careers" },
                    { label: "Contact", href: "/contact" },
                  ].map((link) => (
                    <li key={link.label} className="min-w-0">
                      <Link
                        href={link.href}
                        className="hover:text-primary-light inline-flex min-h-9 max-w-full items-center py-1 text-sm leading-6 font-medium break-words text-zinc-400 transition-colors"
                      >
                        <CmsText>{link.label}</CmsText>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0">
                <h4 className="mb-5 text-sm font-bold text-white">
                  <CmsText>Partner With Us</CmsText>
                </h4>
                <ul className="flex flex-col gap-2">
                  <li>
                    <button
                      type="button"
                      onClick={() => setIsDealerModalOpen(true)}
                      className="hover:text-primary-light min-h-9 max-w-full py-1 text-start text-sm leading-6 font-medium text-zinc-400 transition-colors"
                    >
                      <CmsText>Become a Dealer</CmsText>
                    </button>
                  </li>
                  <li>
                    <Link
                      href="/csr"
                      className="hover:text-primary-light inline-flex min-h-9 max-w-full items-center py-1 text-sm leading-6 font-medium break-words text-zinc-400 transition-colors"
                    >
                      <CmsText>Community & CSR</CmsText>
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="min-w-0">
                <h4 className="mb-5 text-sm font-bold text-white">
                  <CmsText>Contact</CmsText>
                </h4>
                <address className="flex flex-col gap-2 text-sm leading-6 font-medium text-zinc-400 not-italic">
                  <span className="flex min-h-9 items-center py-1 text-white/80">
                    <CmsText>{siteConfig.location}</CmsText>
                  </span>
                  <CmsAnchor
                    href="mailto:info@casilica.com"
                    className="hover:text-primary-light inline-flex min-h-9 items-center py-1 [overflow-wrap:anywhere] transition-colors"
                  >
                    <CmsText>info@casilica.com</CmsText>
                  </CmsAnchor>
                  <CmsAnchor
                    href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                    className="hover:text-primary-light inline-flex min-h-9 items-center py-1 [overflow-wrap:anywhere] transition-colors"
                  >
                    <CmsText>{siteConfig.phone}</CmsText>
                  </CmsAnchor>
                </address>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 pb-14 text-center text-xs leading-6 font-medium text-zinc-500 md:flex-row md:flex-wrap md:gap-x-8 md:pe-16 md:pb-0 md:text-start lg:pe-0">
            <p>
              <CmsText>&copy; </CmsText>
              {new Date().getFullYear()} <CmsText>{siteConfig.name}</CmsText>
              <CmsText>. All rights reserved.</CmsText>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-start">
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
