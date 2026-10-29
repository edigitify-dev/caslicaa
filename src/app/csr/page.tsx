import {
  CmsText,
  CmsImage as Image,
  CmsLink as Link,
} from "@/components/cms/content";

import type { Metadata } from "next";

import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { csrPillars } from "@/config/csr";
import { siteConfig } from "@/config/site";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = {
  title: `Community & Corporate Social Responsibility | ${siteConfig.name}`,
  description:
    "Casilica's Corporate Social Responsibility commitment: empowering local communities, fostering industrial apprenticeships, ensuring workplace safety, and building eco-friendly manufacturing facilities.",
};

/* CSR programs shown in the "Action On The Ground" section.
   Thumbnails live in /public/csr/. Move this to "@/config/csr" if you prefer. */
const csrPrograms = [
  {
    title: "Industrial Apprenticeship & Skill Programs",
    description:
      "We partner with technical institutes to offer hands-on training and apprenticeships in HVAC, sheet metal fabrication, and electrical assembly.",
    image: "/csr/apprenticeship.jpg",
    alt: "Apprentices training on the Casilica shop floor",
  },
  {
    title: "Community Health & Clean Water Drives",
    description:
      "Regular health checkup camps for factory workers and neighboring communities, alongside clean drinking water installation projects.",
    image: "/csr/health-water.jpg",
    alt: "Hands under a clean drinking water tap",
  },
  {
    title: "Local Afforestation & Green Belt Development",
    description:
      "Planting indigenous tree species around our manufacturing hubs in Delhi NCR to increase green cover and improve local air quality.",
    image: "/csr/afforestation.jpg",
    alt: "Young trees planted around a Casilica manufacturing facility",
  },
  {
    title: "Fair Labor & Ethical Supply Chains",
    description:
      "Strict compliance with fair wage policies, safety standards, and ensuring all raw material suppliers adhere to ethical labor standards.",
    image: "/csr/fair-labor.jpg",
    alt: "Handshake between a manager and a factory worker",
  },
  {
    title: "Employee Welfare & Safety First",
    description:
      "Continuous safety training programs, ergonomic workplace upgrades, and healthcare coverage for workers and their families.",
    image: "/csr/employee-welfare.jpg",
    alt: "Safety helmet on a workbench",
  },
  {
    title: "Supporting Regional Industrial Eco-systems",
    description:
      "Prioritizing local vendors and MSME suppliers to boost regional economic growth and sustainable industrial development.",
    image: "/csr/regional-ecosystem.jpg",
    alt: "Industrial facility in a regional manufacturing hub",
  },
];

export default function CsrPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Editorial Hero Section */}
      <section className="relative border-b border-zinc-200 bg-white pt-24 pb-10 md:pt-36">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="max-w-3xl">
            <Reveal>
              <h1 className="text-3xl leading-[1.1] font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
                <CmsText>Engineering with Purpose.</CmsText>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-3 text-base font-medium text-zinc-600 sm:text-lg md:text-xl">
                <CmsText>
                  Community Impact, Technical Skilling & Sustainable
                  Manufacturing
                </CmsText>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="mt-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-xl sm:aspect-[23/8] md:rounded-3xl">
              <Image
                src="/banner/csr_banner_top.png"
                alt="Casilica Corporate & Industrial Outdoor Banner"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1800px"
              />
            </div>
          </Reveal>

          {/* Metrics & Impact Bar */}
          <div className="mt-10 grid grid-cols-2 gap-6 divide-y divide-zinc-200 rounded-2xl border-t border-b border-zinc-200 bg-zinc-50 px-6 py-8 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            <div className="py-2">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <AnimatedCounter value={5000} />
                <span className="text-primary">
                  <CmsText>+</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Lives Impacted via CSR</CmsText>
              </p>
            </div>

            <div className="py-2 sm:pl-6">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <AnimatedCounter value={100} />
                <span>
                  <CmsText>%</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Ethical Wage & Safety Compliance</CmsText>
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <AnimatedCounter value={40} />
                <span className="text-primary">
                  <CmsText>+ Years</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Group Manufacturing Heritage</CmsText>
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl font-bold tracking-tight text-zinc-900 lg:text-4xl">
                <span>
                  <CmsText>0%</CmsText>
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                <CmsText>Hazardous Effluent Release</CmsText>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Responsible Manufacturing in Action */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="relative flex h-full min-h-[320px] flex-col lg:col-span-6 lg:min-h-[500px]">
              <Reveal className="h-full w-full">
                <div className="relative h-full min-h-[320px] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 shadow-lg lg:min-h-[500px]">
                  <Image
                    src="/product/IMG_1356.png"
                    alt="Assembly of Casilica Dehumidifier Equipment"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </Reveal>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <Reveal>
                <h2 className="mt-2 text-2xl leading-snug font-bold tracking-tight text-zinc-900 sm:text-3xl">
                  <CmsText>Serving People, Partners & Communities.</CmsText>
                </h2>
                <p className="mt-3 text-sm leading-relaxed font-medium text-zinc-600">
                  <CmsText>
                    Built around four core pillars: technical skilling,
                    community welfare, environmental stewardship, and workplace
                    safety.
                  </CmsText>
                </p>
              </Reveal>

              <div className="mt-8 flex flex-col gap-6">
                {csrPillars.map((pillar) => (
                  <div key={pillar.title} className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 text-zinc-900">
                      <pillar.icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold tracking-tight text-zinc-900">
                        <CmsText>{pillar.title}</CmsText>
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed font-medium text-zinc-600">
                        <CmsText>{pillar.description}</CmsText>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Outdoor 8x4 Ft Banner Showcase */}
      <section className="border-t border-b border-zinc-200 bg-white py-8">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-md sm:aspect-[2/1] md:rounded-3xl">
            <Image
              src="/banner/csr-training-india-v1.webp"
              alt="Indian apprentices learning industrial automation with an instructor in a technical training workshop"
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1800px"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Active CSR Programs — timeline cards over a landscape backdrop */}
      <section className="relative isolate overflow-hidden border-b border-zinc-200 bg-white py-16 md:py-24">
        {/* Landscape + product backdrop (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden h-full w-full lg:block"
        >
          <Image
            src="/bg_img.png"
            alt=""
            fill
            className="object-contain object-right-bottom"
            // sizes="56vw"
          />
          {/* Fade the photo into the section so the cards stay legible */}
          <div className="absolute inset-0 bg-gradient-to-r from-sky-50 via-sky-50/40 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-sky-50/90 to-transparent" />
        </div>

        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          {/* Header */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <div className="max-w-3xl">
              <Reveal>
                <h2 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
                  <CmsText>Our active CSR programs in regional </CmsText>
                  <span className="text-[#2f5d46]">
                    <CmsText>manufacturing hubs.</CmsText>
                  </span>
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <p className="max-w-md border-l border-zinc-300 pl-5 text-sm leading-relaxed text-zinc-600 lg:mt-3">
                <CmsText>
                  From structured technical apprenticeships for young diploma
                  engineers to local environmental afforestation drives, here is
                  how Casilica actively contributes back to society.
                </CmsText>
              </p>
            </Reveal>
          </div>

          {/* Timeline list */}
          <ol className="relative mt-10 flex max-w-[780px] flex-col gap-3 pl-7 sm:pl-10 md:mt-14">
            {/* vertical rail */}
            <span
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[3px] w-px bg-[#2f5d46]/50 sm:left-[5px]"
            />

            {csrPrograms.map((item) => (
              <li key={item.title} className="relative">
                {/* rail dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -left-7 h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-[#2f5d46] sm:-left-10 sm:h-[9px] sm:w-[9px]"
                />

                <article className="flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-2 shadow-[0_6px_24px_-12px_rgba(15,40,30,0.25)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-5">
                  <div className="relative aspect-[5/2] w-full shrink-0 overflow-hidden rounded-xl bg-zinc-100 sm:aspect-auto sm:h-[104px] sm:w-[260px]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 260px"
                    />
                  </div>

                  <div className="px-2 py-3 sm:py-2 sm:pr-5">
                    <h3 className="text-base leading-snug font-semibold tracking-tight text-zinc-950 md:text-lg">
                      <CmsText>{item.title}</CmsText>
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">
                      <CmsText>{item.description}</CmsText>
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 4: Safe & Empowering Work Environments */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="mb-12 max-w-3xl">
            <Reveal>
              <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl">
                <CmsText>Safe & Empowering Work Environments.</CmsText>
              </h2>
              <p className="mt-3 text-base leading-relaxed font-medium text-zinc-600">
                <CmsText>
                  We ensure clean, safe, and supportive factory conditions for
                  all manufacturing personnel.
                </CmsText>
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                src: "/csr/safety.png",
                alt: "Precision Shop Floor & Safety Standards",
                title: "Workplace Safety",
                text: "Strict PPE compliance and safety protocols across all shop floors.",
              },
              {
                src: "/csr/training.png",
                alt: "Technical Apprenticeships & Training",
                title: "Technical Skilling",
                text: "Hands-on training in CNC fabrication, piping, and equipment assembly.",
              },
              {
                src: "/csr/blood.png",
                alt: "Worker Healthcare & Equal Opportunities",
                title: "Healthcare & Welfare",
                text: "Medical coverage for workers and equal opportunity workplace policies.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-xl"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6 md:p-7">
                    <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                      <CmsText>{card.title}</CmsText>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed font-medium text-zinc-600">
                      <CmsText>{card.text}</CmsText>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / CSR Committee Statement */}
      {/* <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-300 bg-zinc-50 p-10 text-zinc-900 shadow-lg md:p-16">
            <div className="max-w-3xl">
              <span className="mb-3 block text-xs font-bold tracking-widest text-zinc-500 uppercase">
                <CmsText>Partnering For Social Impact</CmsText>
              </span>
              <h2 className="text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl">
                <CmsText>
                  Interested in collaborating on community initiatives or
                  technical training programs?
                </CmsText>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                <CmsText>
                  We welcome partnerships with educational institutions,
                  vocational training centers, NGOs, and industry associations
                  to expand our skill development and social welfare footprint.
                </CmsText>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary hover:bg-primary-hover inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:scale-105"
                >
                  <CmsText>Contact CSR Committee</CmsText>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-7 py-3.5 text-sm font-bold text-zinc-800 shadow-sm transition-all hover:bg-zinc-100"
                >
                  <CmsText>Learn About Our Facility</CmsText>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <CtaSection />
    </div>
  );
}
