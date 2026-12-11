import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { EnquiriesManager } from "@/components/admin/enquiries-manager";

export default async function AdminEnquiriesPage() {
  if (!(await getSession())) redirect("/admin/login");
  return <EnquiriesManager />;
}
