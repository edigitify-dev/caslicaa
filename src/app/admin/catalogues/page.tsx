import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { CataloguesManager } from "@/components/admin/catalogues-manager";

export default async function AdminCataloguesPage() {
  if (!(await getSession())) redirect("/admin/login");
  return <CataloguesManager />;
}
