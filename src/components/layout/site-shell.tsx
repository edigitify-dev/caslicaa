"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Preloader } from "@/components/preloader";
import { SiteTranslator } from "@/components/layout/site-translator";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <SiteTranslator />
      <Preloader />
      <Header />
      <main className="flex min-h-screen flex-1 flex-col pt-[69px] md:pt-[73px]">
        {children}
      </main>
      <Footer />
    </>
  );
}
