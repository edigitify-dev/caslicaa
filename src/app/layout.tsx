import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

import { SiteShell } from "@/components/layout/site-shell";
import { siteConfig } from "@/config/site";
import { WebsiteContentProvider } from "@/components/cms/content";
import { getSafePublishedWebsiteContent } from "@/lib/cms";
import { getPublicProducts } from "@/lib/products";
import { toCatalogProducts } from "@/lib/products-shared";
import { ProductCatalogProvider } from "@/components/products/catalog-provider";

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

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  // Stops browsers (Chrome/Edge/Google Translate) from auto-translating the page.
  // The only language control is the navbar switcher.
  other: { google: "notranslate" },
};

export const viewport: Viewport = {
  themeColor: "#39ad48",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [content, products] = await Promise.all([
    getSafePublishedWebsiteContent(),
    getPublicProducts(),
  ]);
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${sourceSans3.variable} ${geistMono.variable} notranslate h-full antialiased`}
    >
      <body className="bg-background text-foreground flex min-h-full flex-col">
        <WebsiteContentProvider pages={content}>
          <ProductCatalogProvider products={toCatalogProducts(products)}>
            <SiteShell>{children}</SiteShell>
          </ProductCatalogProvider>
        </WebsiteContentProvider>
      </body>
    </html>
  );
}
