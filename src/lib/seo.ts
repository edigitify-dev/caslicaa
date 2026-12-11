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

const searchTitleOverrides: Record<string, string> = {
  "/products": "Industrial Dehumidifiers & Humidifiers | Casilica",
  "/blog": "Industrial Dehumidification Guides | Casilica",
  "/innovation": "Casilica R&D for Industrial Dehumidification",
  "/products/refrigerant-dehumidifier": "Refrigerant Dehumidifier | Casilica",
  "/applications/tyre-creel-room-wire-storage-see-the-tyre-creel-room-industry":
    "Tyre Creel Room & Wire Storage | Casilica",
  "/applications/seed-processing-facilities-cleaning-grading-treatment":
    "Seed Processing Humidity Control | Casilica",
  "/applications/cell-manufacturing-dry-rooms-ultra-low-dew-point":
    "Lithium Battery Dry Room Humidity Control | Casilica",
  "/blog/controlled-product-drying-in-food-and-agricultural-processing":
    "Drying Spices, Seeds & Confectionery",
  "/blog/optimizing-energy-efficiency-in-industrial-dehumidification":
    "Industrial Dehumidifier Energy Efficiency",
  "/blog/pharmaceutical-cleanroom-rh-control-and-cgmp-compliance":
    "Humidity Control for Tablet Presses & Dryers",
  "/blog/condensation-prevention-in-cold-chain-warehouses":
    "Cold Storage Condensation & Ice Control",
  "/blog/preventing-corrosion-in-electrical-switchgear-and-marine-vaults":
    "Humidity Control for Corrosion Prevention",
  "/blog/lithium-ion-dry-room-dew-point-engineering":
    "Lithium Battery Dry Room Dew Point Control",
  "/case-studies/tobacco-katha-drying-dsgroup":
    "Tobacco & Katha Drying | Case Study",
  "/case-studies/diagnostic-kit-manufacturing":
    "Diagnostic Kit Manufacturing | Case Study",
  "/case-studies/hvdc-hall-dehumidification":
    "HVDC Valve Hall Dehumidification | Case Study",
  "/case-studies/ammonium-nitrate-drying":
    "Ammonium Nitrate Drying | Case Study",
  "/case-studies/effervescent-powder-production":
    "Effervescent Powder RH Control | Case Study",
  "/case-studies/data-center-corrosion-prevention":
    "Data Center Corrosion Control | Case Study",
  "/case-studies/cephalosporin-manufacturing":
    "Cephalosporin Moisture Control | Case Study",
  "/case-studies/warehouse-profit-preservation":
    "Warehouse Storage Humidity Control | Case Study",
  "/case-studies/packing-hall-humidity-control":
    "Packing Hall Humidity Control | Case Study",
  "/case-studies/cold-storage-integrity":
    "Cold Storage Dehumidification | Case Study",
  "/case-studies/glass-lamination-dehumidification":
    "Glass Lamination Humidity Control | Case Study",
  "/case-studies/rajnigandha-tobacco-katha":
    "Rajnigandha Humidity Control | Case Study",
  "/case-studies/seed-drying-solutions": "Seed Drying & Storage | Case Study",
  "/case-studies/li-ion-battery-production":
    "Lithium Battery Dry Room | Case Study",
};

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
  const fullTitle = pageTitle(searchTitleOverrides[path] ?? title);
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
