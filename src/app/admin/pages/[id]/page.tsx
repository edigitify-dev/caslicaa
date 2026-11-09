import { redirect, notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import {
  emptyPageRecord,
  getPageRecord,
  getWebsitePageDefinition,
} from "@/lib/cms";
import { PageEditor } from "@/components/admin/page-editor";

export default async function EditWebsitePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await getSession())) redirect("/admin/login");
  const { id } = await params;
  const page = await getWebsitePageDefinition(id);
  if (!page) notFound();
  let record = emptyPageRecord;
  let storageError = "";
  try {
    record = await getPageRecord(id);
  } catch {
    storageError =
      "Could not load saved content. Reload the page once storage is available before editing.";
  }
  return (
    <PageEditor
      key={page.id}
      page={page}
      initialRecord={record}
      storageError={storageError}
    />
  );
}
