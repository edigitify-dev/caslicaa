import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { CertificationsManager } from "@/components/admin/certifications-manager";

export default async function AdminCertificationsPage() {
  if (!(await getSession())) redirect("/admin/login");
  return <CertificationsManager />;
}
