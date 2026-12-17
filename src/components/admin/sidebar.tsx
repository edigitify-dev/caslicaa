"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Briefcase,
  FileText,
  Images,
  Package,
  LogOut,
  ChevronRight,
  PanelsTopLeft,
  Menu,
  X,
  UsersRound,
  Inbox,
  Award,
} from "lucide-react";
import Image from "next/image";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/pages", label: "Website Pages", icon: PanelsTopLeft },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/blogs", label: "Blogs", icon: BookOpen },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/certifications", label: "Certifications", icon: Award },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/catalogues", label: "Catalogues & Leads", icon: FileText },
  { href: "/admin/clients", label: "Client Logos", icon: UsersRound },
  { href: "/admin/jobs", label: "Job Openings", icon: Briefcase },
  { href: "/admin/applications", label: "Career Applications", icon: FileText },
  { href: "/admin/case-studies", label: "Case Studies", icon: FileText },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <>
      <div className="flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-5 lg:hidden">
        <Link
          href="/admin"
          className="text-primary text-sm font-bold tracking-tight"
        >
          Casilica <span className="font-normal text-zinc-400">/ Admin</span>
        </Link>
        <button
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg border border-zinc-200 p-2"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/70 bg-white/95 shadow-[16px_0_80px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <button
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="absolute top-2 right-2 p-2 text-zinc-400 lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="border-b border-zinc-200/70 px-5 py-5">
          <Link href="/admin" className="flex items-center justify-center py-4">
            <Image
              src="/dashlogo.png"
              alt="Casilica Logo"
              width={240}
              height={80}
              className="h-auto w-52 object-contain transition-transform hover:scale-105"
              priority
            />
          </Link>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive =
              href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(href);
            return (
              <Link
                key={href}
                onClick={() => setMobileOpen(false)}
                href={href}
                className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "border-primary/20 bg-primary/10 text-primary border shadow-[0_12px_24px_rgba(49,103,91,0.12)]"
                    : "border border-transparent text-zinc-600 hover:border-zinc-200 hover:bg-zinc-100/80 hover:text-zinc-900"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-primary text-white"
                      : "bg-zinc-100 text-zinc-500 group-hover:bg-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="truncate">{label}</span>
                {isActive && (
                  <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-60" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-zinc-200/70 p-3">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium text-zinc-600 transition-all hover:bg-red-50 hover:text-red-600"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500">
              <LogOut className="h-4 w-4" />
            </span>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
