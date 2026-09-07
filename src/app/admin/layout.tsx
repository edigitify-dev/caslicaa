import { getSession } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/sidebar";
import { siteConfig } from "@/config/site";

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

      <main className="relative min-h-screen pl-72">
        <div className="w-full px-8 py-8 lg:px-12">
          {/* Premium Header Bar */}
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-200/60 pb-6">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.35em] text-primary/80">
                Admin Workspace
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900">
                {siteConfig.name} CMS
              </h1>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-emerald-200 bg-emerald-50/50 px-4 py-2 text-sm font-bold text-emerald-700 shadow-sm backdrop-blur-md transition-all hover:bg-emerald-50">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
              </span>
              Secure Session Active
            </div>
          </div>

          <div className="pb-12">{children}</div>
        </div>
      </main>
    </div>
  );
}
