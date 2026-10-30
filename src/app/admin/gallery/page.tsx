import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { GalleryManager } from "@/components/admin/gallery-manager";

export default async function AdminGalleryPage() {
  if (!(await getSession())) redirect("/admin/login");
  return <GalleryManager />;
}
