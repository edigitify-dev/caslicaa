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
      <section className="relative overflow-hidden border-b border-white/5 bg-primary-dark pb-16 pt-24 pb-14 md:pb-20 md:pt-40">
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
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-primary-light/20 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="max-w-3xl">
            <Reveal>
              <div className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-primary-light">
                GET IN TOUCH
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                Let&apos;s talk about your humidity challenge.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                Share your RH target and load requirements. Our engineering
                team responds directly, typically within one working day.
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
                    Send us a message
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
                    const Wrapper = card.href ? "a" : "div";
                    return (
                      <Wrapper
                        key={card.label}
                        {...(card.href ? { href: card.href } : {})}
                        className="group flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-lg"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                          <card.icon className="h-5 w-5" strokeWidth={1.75} />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            {card.label}
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-zinc-900">{card.value}</div>
                        </div>
                      </Wrapper>
                    );
                  })}
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-6 rounded-2xl border border-black/5 bg-zinc-50 p-6 md:p-7">
                  <div className="mb-5 flex items-center gap-2 text-primary">
                    <Clock className="h-4 w-4" strokeWidth={2} />
                    <span className="text-xs font-bold uppercase tracking-wider">What happens next</span>
                  </div>
                  <ol className="space-y-4">
                    {[
                      "We review your requirement against your RH target and load.",
                      "An engineer reaches out directly, typically within one working day.",
                      "We scope the right system, no generic quotes.",
                    ].map((step, index) => (
                      <li key={step} className="flex items-start gap-3 text-sm font-medium leading-relaxed text-zinc-600">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {index + 1}
                        </span>
                        {step}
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
