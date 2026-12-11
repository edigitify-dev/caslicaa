import "server-only";

import { db } from "@/db";
import { websitePages } from "@/db/schema";
import manifest from "@/config/cms/pages.json";
import type { ContentValues, PageRecord, WebsitePage } from "@/lib/cms-shared";
import { eq } from "drizzle-orm";
import { getPublicProducts } from "@/lib/products";
import { migrateLegacyContactValues } from "@/lib/cms-contact-values";
import { cache } from "react";
import {
  buildWebsitePageDefinitions,
  withCollectionFields,
} from "@/lib/cms-catalog";
import { getBlogs, getCaseStudies, getJobs } from "@/lib/data-fetchers";
import { getPublicGallery } from "@/lib/gallery";

export const websitePageDefinitions = manifest as WebsitePage[];
export const findWebsitePage = (id: string) =>
  websitePageDefinitions.find((page) => page.id === id);

export const getWebsitePageDefinitions = cache(async () => {
  const [products, blogs, caseStudies, jobs, gallery] = await Promise.all([
    getPublicProducts(),
    getBlogs(),
    getCaseStudies(),
    getJobs(),
    getPublicGallery(),
  ]);
  return buildWebsitePageDefinitions(websitePageDefinitions, products).map(
    (page) => {
      if (page.id === "home")
        return withCollectionFields(
          page,
          caseStudies.slice(0, 3),
          "/case-studies",
        );
      if (page.id === "case-studies")
        return withCollectionFields(page, caseStudies, "/case-studies");
      if (page.id === "blog") return withCollectionFields(page, blogs, "/blog");
      if (page.id === "careers")
        return withCollectionFields(page, jobs, "/careers");
      if (page.id === "gallery")
        return withCollectionFields(page, [
          ...gallery.items,
          ...gallery.categories,
        ]);
      return page;
    },
  );
});

export async function getWebsitePageDefinition(id: string) {
  return (await getWebsitePageDefinitions()).find((page) => page.id === id);
}

export const emptyPageRecord: PageRecord = {
  draft: {},
  published: {},
  revision: 0,
  updatedAt: null,
  publishedAt: null,
};

export async function getPageRecord(id: string): Promise<PageRecord> {
  if (!db)
    throw new Error(
      "Database is not configured. Connect the database to save page content.",
    );
  const [record] = await db
    .select()
    .from(websitePages)
    .where(eq(websitePages.id, id))
    .limit(1);
  return record
    ? {
        draft: migrateLegacyContactValues(record.draft),
        published: migrateLegacyContactValues(record.published),
        revision: record.revision,
        updatedAt: record.updatedAt.toISOString(),
        publishedAt: record.publishedAt?.toISOString() ?? null,
      }
    : { ...emptyPageRecord };
}

export async function getPublishedWebsiteContent(): Promise<
  Record<string, ContentValues>
> {
  if (!db) return {};
  const records = await db
    .select({ id: websitePages.id, published: websitePages.published })
    .from(websitePages);
  return Object.fromEntries(
    records.flatMap((record) => {
      const page = findWebsitePage(record.id);
      const path =
        page?.path ??
        (/^products-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.id)
          ? `/products/${record.id.slice("products-".length)}`
          : null);
      return path ? [[path, migrateLegacyContactValues(record.published)]] : [];
    }),
  );
}

export async function getSafePublishedWebsiteContent() {
  try {
    return await getPublishedWebsiteContent();
  } catch (error) {
    console.error(
      "[Website content] Published content unavailable",
      error instanceof Error ? error.message : "Unknown error",
    );
    return {};
  }
}
