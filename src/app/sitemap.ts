import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getPublicSeoInventory } from "@/lib/seo-inventory";
import { absoluteUrl, seoImage } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  return (await getPublicSeoInventory()).map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: entry.lastModified,
    images: entry.image ? [seoImage(entry.image)] : undefined,
  }));
}
