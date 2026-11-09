import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/db";
import { websitePages } from "@/db/schema";
import {
  getWebsitePageDefinition,
  websitePageDefinitions,
} from "@/lib/cms";
import { PageLibrary } from "@/components/admin/page-library";

export default async function WebsitePages() {
  if (!(await getSession())) redirect("/admin/login");
  let storageError = "";
  const records: Record<
    string,
    {
      publishedAt: string | null;
      updatedAt: string;
      hasDraft: boolean;
      customized: boolean;
    }
  > = {};
  try {
    if (!db) throw new Error("Database not configured");
    const rows = await db.select().from(websitePages);
    for (const row of rows)
      records[row.id] = {
        publishedAt: row.publishedAt?.toISOString() ?? null,
        updatedAt: row.updatedAt.toISOString(),
        hasDraft: JSON.stringify(row.draft) !== JSON.stringify(row.published),
        customized: Object.keys(row.published).length > 0,
      };
  } catch {
    storageError =
      "Page storage is not ready. You can browse and prepare content; saving requires the website_pages database migration.";
  }
  const pages = await Promise.all(
    websitePageDefinitions.map(async (definition) => {
      const { fields, ...page } =
        (await getWebsitePageDefinition(definition.id)) ?? definition;
      return {
        ...page,
        fieldCount: fields.length,
        sectionCount: new Set(fields.map((field) => field.group)).size,
        ...records[page.id],
      };
    }),
  );
  return <PageLibrary pages={pages} storageError={storageError} />;
}
