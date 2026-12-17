import type { Metadata } from "next";
import { FileBadge2 } from "lucide-react";
import { CmsText } from "@/components/cms/content";
import { CertificationsGallery } from "@/components/certifications/certifications-gallery";
import { StaticPageSeo } from "@/components/seo/static-page-seo";
import { seoPages } from "@/config/seo-pages";
import { getPublicCertifications } from "@/lib/certifications";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  seoPages.find((page) => page.path === "/certifications")!,
);
export const dynamic = "force-dynamic";

export default async function CertificationsPage() {
  const certificates = await getPublicCertifications();
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <StaticPageSeo path="/certifications" />
      <section className="relative isolate overflow-hidden border-b border-[#dce5dc] bg-[#f4f7f2] pt-28 pb-12 md:pt-36 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_30%,#dfe9dc_0%,transparent_55%),linear-gradient(115deg,#fff_10%,#f4f7f2_65%,#e9efe5_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 -right-36 -z-10 size-[440px] rounded-full border border-white/70 sm:-top-64 sm:right-0 sm:size-[680px]"
        >
          <div className="absolute inset-10 rounded-full border border-[#b9cbb5]/25 sm:inset-14" />
          <div className="absolute inset-20 rounded-full border border-white/70 sm:inset-28" />
        </div>
        <div className="relative mx-auto flex min-h-28 max-w-7xl items-center justify-between gap-8 px-5 sm:min-h-40 sm:px-8 lg:min-h-44 lg:px-12">
          <div className="relative z-10">
            <h1 className="text-4xl leading-[1.08] font-medium tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.4rem]">
              <CmsText>Certifications</CmsText>
            </h1>
            <div aria-hidden="true" className="mt-6 h-px w-14 bg-[#a89973]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none relative hidden h-44 w-60 shrink-0 sm:block lg:h-48 lg:w-80"
          >
            <div className="absolute top-0 right-14 h-44 w-36 -rotate-12 rounded-xl border border-white/90 bg-white/35 shadow-[0_8px_32px_-16px_rgba(37,68,43,.15)] lg:right-20 lg:h-48 lg:w-40" />
            <div className="absolute top-0 right-4 h-44 w-36 rotate-8 rounded-xl border border-white bg-linear-to-br from-white/95 to-[#f4f7ef]/90 p-3 shadow-[0_16px_48px_-20px_rgba(37,68,43,.24)] lg:right-10 lg:h-48 lg:w-40">
              <div className="flex h-full flex-col items-center justify-center rounded-md border border-[#a89973]/25">
                <FileBadge2
                  strokeWidth={0.8}
                  className="size-16 text-[#688367]/75 lg:size-20"
                />
                <div className="mt-4 h-px w-12 bg-[#b7c6ae]/50" />
                <div className="mt-2 h-px w-8 bg-[#b7c6ae]/35" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="certificate-collection"
        aria-label="Certifications"
        className="py-10 md:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {certificates.length ? (
            <CertificationsGallery items={certificates} />
          ) : (
            <p className="rounded-2xl border border-zinc-200 bg-zinc-50/60 px-6 py-16 text-center text-sm text-zinc-500">
              <CmsText>Certificates will be available here soon.</CmsText>
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
