import type { Metadata } from "next";
import type { ProductDetail } from "@/config/products";
import { resolveAssetUrl } from "./asset-urls";
import { isSiteIndexable, resolveSiteOrigin } from "./site-url";

export const organizationId = `${resolveSiteOrigin()}/#organization`;
export const websiteId = `${resolveSiteOrigin()}/#website`;
export const defaultDescription =
  "Casilica manufactures industrial dehumidifiers, air handling units and humidity-control systems for pharmaceutical, food, battery and industrial applications.";

export function absoluteUrl(path = "/") {
  if (!path.startsWith("/") || path.startsWith("//"))
    throw new Error("A local website path is required.");
  const url = new URL(path, resolveSiteOrigin());
  if (url.origin !== resolveSiteOrigin())
    throw new Error("Canonical paths must stay on the website origin.");
  url.search = "";
  url.hash = "";
  return url.href;
}

export function seoImage(source: string) {
  const resolved = resolveAssetUrl(source);
  const url = new URL(resolved, resolveSiteOrigin());
  return /^https?:$/.test(url.protocol)
    ? url.href
    : absoluteUrl("/opengraph-image");
}

export function plainText(value: string) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isoDate(value?: string | Date | null) {
  if (!value) return undefined;
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const day = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(day.getTime()) && day.toISOString().startsWith(value)
      ? value
      : undefined;
  }
  if (
    typeof value === "string" &&
    /^[A-Za-z]{3,9} \d{1,2}, \d{4}$/.test(value)
  ) {
    const day = new Date(`${value} UTC`);
    return Number.isNaN(day.getTime())
      ? undefined
      : day.toISOString().slice(0, 10);
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

function pageTitle(title: string) {
  return title.includes("Casilica") ? title : `${title} | Casilica`;
}

export function getProductSeo(product: ProductDetail) {
  return {
    path: `/products/${product.slug}`,
    title: pageTitle(plainText(product.seoTitle?.trim() || product.title)),
    description: plainText(
      product.seoDescription?.trim() || product.description,
    ),
    image: product.mainImage,
  };
}

export function createPageMetadata({
  path,
  title,
  description,
  image,
  article,
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
  article?: { publishedTime?: string; author?: string };
}): Metadata {
  const fullTitle = pageTitle(title);
  const summary = plainText(description);
  const url = absoluteUrl(path);
  const images = [
    {
      url: image ? seoImage(image) : absoluteUrl("/opengraph-image"),
      alt: plainText(title),
    },
  ];
  return {
    title: { absolute: fullTitle },
    description: summary,
    alternates: { canonical: url },
    robots: {
      index: isSiteIndexable(),
      follow: true,
      googleBot: {
        index: isSiteIndexable(),
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: fullTitle,
      description: summary,
      url,
      siteName: "Casilica",
      locale: "en_IN",
      images,
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.publishedTime,
            authors: article.author ? [article.author] : undefined,
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: summary,
      images,
    },
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function organizationSchema(
  contact: { telephone?: string; email?: string } = {},
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Casilica",
        legalName: "Casilica DH Private Limited",
        url: absoluteUrl("/"),
        description: defaultDescription,
        logo: { "@type": "ImageObject", url: seoImage("/logo.png") },
        ...(contact.telephone ? { telephone: contact.telephone } : {}),
        ...(contact.email ? { email: contact.email } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: "37/5B, Gwalior House, Rajpur Road, Civil Lines",
          addressLocality: "Delhi",
          addressRegion: "Delhi",
          postalCode: "110054",
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
        name: "Casilica",
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function pageSchema(
  path: string,
  title: string,
  description: string,
  type = "WebPage",
) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: plainText(title),
    description: plainText(description),
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
