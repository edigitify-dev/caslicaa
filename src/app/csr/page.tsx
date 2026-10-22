
import { CmsText, CmsImage as Image, CmsLink as Link } from "@/components/cms/content";



import type { Metadata } from "next";


import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { csrInitiatives, csrPillars } from "@/config/csr";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Community & Corporate Social Responsibility | ${siteConfig.name}`,
  description:
    "Casilica's Corporate Social Responsibility commitment: empowering local communities, fostering industrial apprenticeships, ensuring workplace safety, and building eco-friendly manufacturing facilities.",
};

export default function CsrPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Editorial Hero Section */}
      <section className="relative border-b border-zinc-200 bg-white pt-24 pb-10 md:pt-36">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          {/* Concise, Minimalist Hero Title Header */}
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

          {/* High-Impact Public Banner Image — 100% Complete Image Visible */}
          <Reveal delay={0.2} className="mt-8">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-xl sm:aspect-[23/8] md:rounded-3xl">
              <Image
                src="/banner/csr_banner_top.jpg"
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
            {/* Left: Real Manufacturing Assembly Photo */}
            <div className="relative flex h-full min-h-[320px] flex-col lg:col-span-6 lg:min-h-[500px]">
              <Reveal className="h-full w-full">
                <div className="relative h-full min-h-[320px] w-full overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 shadow-lg lg:min-h-[500px]">
                  <Image
                    src="/product/IMG_1356.JPG"
                    alt="Assembly of Casilica Dehumidifier Equipment"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right: Pillars & Values */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <Reveal>
                <span className="text-primary text-xs font-bold tracking-widest uppercase">
                  <CmsText>Our Framework</CmsText>
                </span>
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

      {/* Section 2: Outdoor 8x4 Ft Banner Showcase — 100% Complete Image Visible */}
      <section className="border-t border-b border-zinc-200 bg-white py-8">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-md sm:aspect-[2/1] md:rounded-3xl">
            <Image
              src="/banner/csr_banner_bottom.jpg"
              alt="Casilica CSR Apprenticeship & Community Training"
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1800px"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Community Initiatives & Vocational Skilling (Executive Editorial Row List - NO Cards) */}
      <section className="border-b border-zinc-200 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="flex flex-col justify-between gap-6 border-b-2 border-zinc-900 pb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Reveal>
                <span className="text-primary text-xs font-bold tracking-widest uppercase">
                  <CmsText>Action On The Ground</CmsText>
                </span>
                <h2 className="mt-2 text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl">
                  <CmsText>
                    Our active CSR programs in regional manufacturing hubs.
                  </CmsText>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="max-w-lg text-sm leading-relaxed font-medium text-zinc-600 md:text-base">
                <CmsText>
                  From structured technical apprenticeships for young diploma
                  engineers to local environmental afforestation drives, here is
                  how Casilica actively contributes back to society.
                </CmsText>
              </p>
            </Reveal>
          </div>

          {/* Executive Editorial Row List */}
          <div className="divide-y divide-zinc-200 border-b border-zinc-200">
            {csrInitiatives.map((item) => (
              <div
                key={item.number}
                className="group relative flex flex-col justify-between gap-6 border-l-4 border-transparent px-4 py-8 transition-all duration-300 hover:border-zinc-900 hover:bg-zinc-50/80 sm:px-6 lg:flex-row lg:items-center"
              >
                {/* Index & Category */}
                <div className="flex shrink-0 items-center gap-4 lg:w-1/4">
                  <span className="font-mono text-2xl font-black text-zinc-300 transition-colors group-hover:text-zinc-900">
                    <CmsText>{item.number}</CmsText>
                  </span>
                  <span className="inline-block rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-[11px] font-bold tracking-wider text-zinc-700 uppercase">
                    <CmsText>{item.category}</CmsText>
                  </span>
                </div>

                {/* Title & Narrative Explanation */}
                <div className="lg:w-3/4">
                  <h3 className="group-hover:text-primary text-lg font-bold tracking-tight text-zinc-900 transition-colors md:text-xl">
                    <CmsText>{item.title}</CmsText>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed font-medium text-zinc-600">
                    <CmsText>{item.description}</CmsText>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Real Precision Engineering & Workplace Welfare (Cards with Complete Images) */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="mb-12 max-w-3xl">
            <Reveal>
              <span className="text-primary text-xs font-bold tracking-widest uppercase">
                <CmsText>Workforce First</CmsText>
              </span>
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

          {/* Cards Grid featuring Stretched Complete Images */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Card 1 */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-xl">
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                  <Image
                    src="/product/IMG_1235.JPG"
                    alt="Precision Shop Floor & Safety Standards"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                    <CmsText>Workplace Safety</CmsText>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed font-medium text-zinc-600">
                    <CmsText>
                      Strict PPE compliance and safety protocols across all shop
                      floors.
                    </CmsText>
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-xl">
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                  <Image
                    src="/product/IMG_1233.JPG"
                    alt="Technical Apprenticeships & Training"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                    <CmsText>Technical Skilling</CmsText>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed font-medium text-zinc-600">
                    <CmsText>
                      Hands-on training in CNC fabrication, piping, and
                      equipment assembly.
                    </CmsText>
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-xl">
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                  <Image
                    src="/product/IMG_1369.JPG"
                    alt="Worker Healthcare & Equal Opportunities"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                    <CmsText>Healthcare & Welfare</CmsText>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed font-medium text-zinc-600">
                    <CmsText>
                      Medical coverage for workers and equal opportunity
                      workplace policies.
                    </CmsText>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Call-to-Action / CSR Committee Statement (Clean White Base, NO Black BG) */}
      <section className="bg-white py-16 md:py-24">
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
      </section>
    </div>
  );
}
