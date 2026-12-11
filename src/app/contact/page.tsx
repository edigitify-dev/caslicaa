import { StaticPageSeo } from "@/components/seo/static-page-seo";
import { createPageMetadata } from "@/lib/seo";
import { seoPages } from "@/config/seo-pages";
import { CmsText, CmsAnchor } from "@/components/cms/content";

import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = createPageMetadata(
  seoPages.find((page) => page.path === "/contact")!,
);

const contactEmail = "sales@casilica.com";
const contactPhone = "+91-7982745520";

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: contactEmail,
    href: `mailto:${contactEmail}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: contactPhone,
    href: `tel:${contactPhone.replace(/[^\d+]/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
    href: "https://maps.app.goo.gl/w6SbtVt3QpQKzTso9",
  },
];

export default function ContactPage() {
  return (
    <>
      <StaticPageSeo path="/contact" />
      {/* Hero */}
      <section className="bg-primary-dark relative overflow-hidden border-b border-white/5 pt-24 pb-16 md:pt-40 md:pb-20">
        {/* Grid Texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 80%)",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 0%, black, transparent 80%)",
          }}
        />

        {/* Background Glow */}
        <div className="bg-primary/20 pointer-events-none absolute top-1/3 -left-40 h-[500px] w-[500px] rounded-full blur-[140px]" />
        <div className="bg-primary-light/20 pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="max-w-3xl">
            <Reveal delay={0.1}>
              <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                <CmsText>
                  Let&apos;s talk about your humidity challenge.
                </CmsText>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed font-medium text-zinc-400 lg:text-lg">
                <CmsText>
                  Share your RH target and load requirements. Our engineering
                  team responds directly, typically within one working day.
                </CmsText>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="relative bg-zinc-50/70 py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_24px_80px_-36px_rgba(15,23,42,0.22)]">
              <div className="grid lg:grid-cols-12">
                <div className="min-w-0 p-6 sm:p-8 lg:col-span-7 lg:p-10 xl:p-12">
                  <div className="mb-8">
                    <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                      <CmsText>Tell us what you need.</CmsText>
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-500">
                      <CmsText>
                        Share a few details and our engineering team will help
                        you find the right solution.
                      </CmsText>
                    </p>
                  </div>
                  <ContactForm />
                </div>

                <aside className="border-t border-zinc-200/80 bg-zinc-50/80 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-10 xl:p-12">
                  <p className="text-primary mb-2 text-xs font-bold tracking-[0.16em] uppercase">
                    <CmsText>Contact information</CmsText>
                  </p>
                  <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
                    <CmsText>Talk to our team</CmsText>
                  </h2>

                  <div className="mt-6 divide-y divide-zinc-200/80">
                    {contactCards.map((card) => {
                      const Wrapper = card.href ? CmsAnchor : "div";
                      return (
                        <Wrapper
                          key={card.label}
                          {...(card.href ? { href: card.href } : {})}
                          {...(card.label === "Location"
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                          className="group flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                        >
                          <span className="text-primary flex size-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-white">
                            <card.icon
                              aria-hidden="true"
                              className="size-[18px]"
                              strokeWidth={1.75}
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                              <CmsText>{card.label}</CmsText>
                            </span>
                            <span className="group-hover:text-primary mt-1 block text-sm font-medium break-words text-zinc-800 transition-colors">
                              <CmsText>{card.value}</CmsText>
                            </span>
                          </span>
                        </Wrapper>
                      );
                    })}
                  </div>
                  <div className="mt-6 space-y-5 border-t border-zinc-200/80 pt-6 text-sm leading-relaxed text-zinc-600">
                    <div>
                      <h3 className="font-semibold text-zinc-900">
                        <CmsText>Communication address</CmsText>
                      </h3>
                      <p>
                        <CmsAnchor
                          href="https://maps.app.goo.gl/w6SbtVt3QpQKzTso9"
                          target="_blank"
                          rel="noreferrer"
                          className="transition-colors hover:text-primary"
                        >
                          <CmsText>{siteConfig.communicationAddress}</CmsText>
                        </CmsAnchor>
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-zinc-200/80 pt-7">
                    <div className="text-primary flex items-center gap-2">
                      <Clock aria-hidden="true" className="size-4" />
                      <span className="text-xs font-bold tracking-[0.12em] uppercase">
                        <CmsText>What happens next</CmsText>
                      </span>
                    </div>
                    <ol className="mt-5 space-y-4">
                      {[
                        "We review your requirement against your RH target and load.",
                        "An engineer reaches out directly, typically within one working day.",
                        "We scope the right system, no generic quotes.",
                      ].map((step, index) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm leading-6 text-zinc-600"
                        >
                          <span className="text-primary flex size-6 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-[11px] font-semibold">
                            {index + 1}
                          </span>
                          <CmsText>{step}</CmsText>
                        </li>
                      ))}
                    </ol>
                  </div>
                </aside>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white pb-12 md:pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_24px_80px_-36px_rgba(15,23,42,0.18)]">
              <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                <div>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
                    <CmsText>{siteConfig.communicationAddress}</CmsText>
                  </h2>
                </div>
                <CmsAnchor
                  href="https://maps.app.goo.gl/w6SbtVt3QpQKzTso9"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary text-sm font-semibold hover:underline"
                >
                  <CmsText>Open in Google Maps</CmsText>
                </CmsAnchor>
              </div>
              <iframe
                title="Map to Casilica at B6, Sector A2, Tronica City, Loni"
                src="https://www.google.com/maps?q=B6%2C%20Sector%20A2%2C%20Tronica%20City%2C%20Loni%2C%20UP%20201102&output=embed"
                className="h-[320px] w-full border-0 sm:h-[400px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
