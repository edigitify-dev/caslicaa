import { redirect } from "next/navigation";
import { ClientsManager } from "@/components/admin/clients-manager";
import { getSession } from "@/lib/auth";

export default async function AdminClientsPage() {
  if (!(await getSession())) redirect("/admin/login");
  return <ClientsManager />;
}
