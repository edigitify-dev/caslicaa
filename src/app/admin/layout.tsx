import { getSession } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Casilica administration",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    return <>{children}</>;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(49,103,91,0.16)_0%,_transparent_30%),radial-gradient(circle_at_top_right,_rgba(50,182,153,0.12)_0%,_transparent_28%),linear-gradient(180deg,_#f8fbfa_0%,_#eef4f1_100%)] text-zinc-900">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] bg-[size:72px_72px] opacity-15" />

      <AdminSidebar />

      <main className="relative min-h-screen lg:pl-72">
        <div className="w-full px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="pb-12">{children}</div>
        </div>
      </main>
    </div>
  );
}
