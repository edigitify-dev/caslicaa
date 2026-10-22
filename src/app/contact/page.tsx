
import { CmsText, CmsAnchor } from "@/components/cms/content";



import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Get in Touch | ${siteConfig.name}`,
  description:
    "Talk to our engineering team about your humidity control, dehumidification or air-handling requirement.",
};

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary-dark relative overflow-hidden border-b border-white/5 pt-24 pb-14 pb-16 md:pt-40 md:pb-20">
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
            <Reveal>
              <div className="text-primary-light mb-4 text-xs font-black tracking-[0.2em] uppercase">
                <CmsText>GET IN TOUCH</CmsText>
              </div>
            </Reveal>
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
      <section className="relative bg-white py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="rounded-[2rem] border border-black/5 bg-zinc-50 p-6 md:p-10">
                  <h2 className="mb-6 text-xl font-bold tracking-tight text-zinc-900 md:text-2xl">
                    <CmsText>Send us a message</CmsText>
                  </h2>
                  <ContactForm />
                </div>
              </Reveal>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="space-y-3">
                  {contactCards.map((card) => {
                    const Wrapper = card.href ? CmsAnchor : "div";
                    return (
                      <Wrapper
                        key={card.label}
                        {...(card.href ? { href: card.href } : {})}
                        className="group hover:border-primary/20 flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                      >
                        <div className="bg-primary/10 text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110">
                          <card.icon className="h-5 w-5" strokeWidth={1.75} />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase">
                            <CmsText>{card.label}</CmsText>
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-zinc-900">
                            <CmsText>{card.value}</CmsText>
                          </div>
                        </div>
                      </Wrapper>
                    );
                  })}
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-6 rounded-2xl border border-black/5 bg-zinc-50 p-6 md:p-7">
                  <div className="text-primary mb-5 flex items-center gap-2">
                    <Clock className="h-4 w-4" strokeWidth={2} />
                    <span className="text-xs font-bold tracking-wider uppercase">
                      <CmsText>What happens next</CmsText>
                    </span>
                  </div>
                  <ol className="space-y-4">
                    {[
                      "We review your requirement against your RH target and load.",
                      "An engineer reaches out directly, typically within one working day.",
                      "We scope the right system, no generic quotes.",
                    ].map((step, index) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm leading-relaxed font-medium text-zinc-600"
                      >
                        <span className="bg-primary/10 text-primary flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                          <CmsText>{index + 1}</CmsText>
                        </span>
                        <CmsText>{step}</CmsText>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
