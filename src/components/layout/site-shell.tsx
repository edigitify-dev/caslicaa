"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Preloader } from "@/components/preloader";
import { SiteTranslator } from "@/components/layout/site-translator";
import { SharedContentScope } from "@/components/cms/content";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { EnquiryFloat } from "@/components/layout/enquiry-float";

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
      <SharedContentScope>
        <Header />
        <WhatsAppFloat />
        <EnquiryFloat />
      </SharedContentScope>
      <main className="flex min-h-screen flex-1 flex-col">{children}</main>
      <SharedContentScope>
        <Footer />
      </SharedContentScope>
    </>
  );
}
