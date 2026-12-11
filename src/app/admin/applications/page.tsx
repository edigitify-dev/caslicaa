import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ApplicationsManager } from "@/components/admin/applications-manager";

export default async function AdminApplicationsPage() {
  if (!(await getSession())) redirect("/admin/login");
  return <ApplicationsManager />;
}
