import "server-only";

import { db } from "@/db";
import { websitePages } from "@/db/schema";
import manifest from "@/config/cms/pages.json";
import type { ContentValues, PageRecord, WebsitePage } from "@/lib/cms-shared";
import { unstable_cache } from "next/cache";
import { eq } from "drizzle-orm";

export const websitePageDefinitions = manifest as WebsitePage[];
export const findWebsitePage = (id: string) =>
  websitePageDefinitions.find((page) => page.id === id);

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
        draft: record.draft,
        published: record.published,
        revision: record.revision,
        updatedAt: record.updatedAt.toISOString(),
        publishedAt: record.publishedAt?.toISOString() ?? null,
      }
    : { ...emptyPageRecord };
}

export const getPublishedWebsiteContent = unstable_cache(
  async (): Promise<Record<string, ContentValues>> => {
    if (!db) return {};
    const records = await db
      .select({ id: websitePages.id, published: websitePages.published })
      .from(websitePages);
    return Object.fromEntries(
      records.flatMap((record) => {
        const page = findWebsitePage(record.id);
        return page ? [[page.path, record.published]] : [];
      }),
    );
  },
  ["website-published-content"],
  { tags: ["website-content"], revalidate: 300 },
);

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
