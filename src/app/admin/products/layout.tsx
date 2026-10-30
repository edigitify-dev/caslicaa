import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function ProductsAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await getSession())) redirect("/admin/login");
  return children;
}
