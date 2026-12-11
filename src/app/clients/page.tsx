import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CmsText } from "@/components/cms/content";
import { Reveal } from "@/components/motion/reveal";
import { StaticPageSeo } from "@/components/seo/static-page-seo";
import { seoPages } from "@/config/seo-pages";
import { createPageMetadata } from "@/lib/seo";
import { getPublicClientLogos } from "@/lib/clients";

export const metadata: Metadata = createPageMetadata(
  seoPages.find((page) => page.path === "/clients")!,
);

export default async function ClientsPage() {
  const clients = await getPublicClientLogos();

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <StaticPageSeo path="/clients" />
      <section className="border-b border-zinc-200 bg-zinc-50/70 pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <Link
              href="/"
              className="text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-950"
            >
              <CmsText>Home</CmsText>
            </Link>
            <h1 className="mt-8 text-4xl leading-tight font-semibold tracking-[-0.04em] text-zinc-950 sm:text-5xl lg:text-6xl">
              <CmsText>Our clients</CmsText>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
              <CmsText>
                Organizations who have trusted Casilica with their air treatment
                and humidity control requirements.
              </CmsText>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {clients.length ? (
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-7 sm:gap-x-7 sm:gap-y-9">
              {clients.map((client, index) => (
                <Reveal
                  key={client.id}
                  delay={Math.min(index % 10, 5) * 0.035}
                  className="w-[calc(50%-10px)] sm:w-[calc(33.333%-19px)] lg:w-[calc(25%-21px)] xl:w-[calc(20%-23px)]"
                >
                  <div className="group flex h-28 w-full items-center justify-center sm:h-32">
                    <div className="relative h-16 w-full max-w-[190px] transition-transform duration-300 group-hover:scale-[1.04] sm:h-[4.5rem]">
                      <Image
                        src={client.image}
                        alt={client.alt || client.name || `Client logo ${index + 1}`}
                        fill
                        unoptimized={/^https?:\/\//.test(client.image)}
                        className="object-contain"
                        sizes="(min-width: 1280px) 180px, (min-width: 640px) 25vw, 45vw"
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-zinc-200 bg-zinc-50 p-8 text-center text-sm text-zinc-600">
              <CmsText>Client logos will appear here.</CmsText>
            </p>
          )}
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50/70 py-10 md:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p className="max-w-xl text-sm leading-6 text-zinc-600 sm:text-base">
            <CmsText>Discuss your project with our engineering team.</CmsText>
          </p>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#17483b] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#10382e] sm:self-auto"
          >
            <CmsText>Contact Casilica</CmsText>
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
