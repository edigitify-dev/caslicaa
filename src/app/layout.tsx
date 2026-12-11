import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { SiteShell } from "@/components/layout/site-shell";
import { siteConfig } from "@/config/site";
import { WebsiteContentProvider } from "@/components/cms/content";
import { getSafePublishedWebsiteContent } from "@/lib/cms";
import { getPublicProducts } from "@/lib/products";
import { toCatalogProducts } from "@/lib/products-shared";
import { ProductCatalogProvider } from "@/components/products/catalog-provider";
import { createPageMetadata, organizationSchema } from "@/lib/seo";
import { resolveSiteOrigin } from "@/lib/site-url";
import { JsonLd } from "@/components/seo/json-ld";
import { seoPages } from "@/config/seo-pages";
import { contentKey } from "@/lib/cms-shared";

import "./globals.css";

const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Variable.woff2",
      weight: "300 900",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-VariableItalic.woff2",
      weight: "300 900",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

const sourceSans3 = localFont({
  src: [
    {
      path: "./fonts/SourceSans3-Variable.woff2",
      weight: "200 900",
      style: "normal",
    },
    {
      path: "./fonts/SourceSans3-VariableItalic.woff2",
      weight: "200 900",
      style: "italic",
    },
  ],
  variable: "--font-source-sans-3",
  display: "swap",
});

export const metadata: Metadata = {
  ...createPageMetadata(seoPages[0]),
  metadataBase: new URL(resolveSiteOrigin()),
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  // Stops browsers (Chrome/Edge/Google Translate) from auto-translating the page.
  // The only language control is the navbar switcher.
  other: { google: "notranslate" },
};

export const viewport: Viewport = {
  themeColor: "#234a41",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [content, products] = await Promise.all([
    getSafePublishedWebsiteContent(),
    getPublicProducts(),
  ]);
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={`${satoshi.variable} ${sourceSans3.variable} notranslate h-full antialiased`}
    >
      <body className="bg-background text-foreground flex min-h-full flex-col">
        <noscript>
          <style>{`#site-preloader{display:none!important}[data-motion-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd
          data={organizationSchema({
            telephone:
              content["*"]?.[contentKey(siteConfig.phone)] ?? siteConfig.phone,
            email:
              content["*"]?.[contentKey(siteConfig.email)] ?? siteConfig.email,
          })}
        />
        <WebsiteContentProvider pages={content}>
          <ProductCatalogProvider products={toCatalogProducts(products)}>
            <SiteShell>{children}</SiteShell>
          </ProductCatalogProvider>
        </WebsiteContentProvider>
      </body>
    </html>
  );
}
