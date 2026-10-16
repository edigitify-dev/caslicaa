import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap, HeartHandshake, Leaf, ShieldCheck, Users } from "lucide-react";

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
    <div className="bg-white text-zinc-900 min-h-screen">
      {/* Editorial Hero Section */}
      <section className="relative bg-white pt-24 md:pt-36 pb-10 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          {/* Concise, Minimalist Hero Title Header */}
          <div className="max-w-3xl">
            <Reveal>
              <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
                Engineering with Purpose.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-3 text-base font-medium text-zinc-600 sm:text-lg md:text-xl">
                Community Impact, Technical Skilling & Sustainable Manufacturing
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
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 border-t border-b border-zinc-200 py-8 bg-zinc-50 rounded-2xl px-6">
            <div className="py-2">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <AnimatedCounter value={5000} />
                <span className="text-primary">+</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Lives Impacted via CSR
              </p>
            </div>

            <div className="py-2 sm:pl-6">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <AnimatedCounter value={100} />
                <span>%</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Ethical Wage & Safety Compliance
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <AnimatedCounter value={40} />
                <span className="text-primary">+ Years</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Group Manufacturing Heritage
              </p>
            </div>

            <div className="py-2 lg:pl-6">
              <div className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
                <span>0%</span>
              </div>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Hazardous Effluent Release
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Responsible Manufacturing in Action */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left: Real Manufacturing Assembly Photo */}
            <div className="relative flex h-full min-h-[320px] flex-col lg:col-span-6 lg:min-h-[500px]">
              <Reveal className="h-full w-full">
                <div className="relative h-full w-full min-h-[320px] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 shadow-lg lg:min-h-[500px]">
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
            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Our Framework
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 leading-snug">
                  Serving People, Partners & Communities.
                </h2>
                <p className="mt-3 text-sm text-zinc-600 leading-relaxed font-medium">
                  Built around four core pillars: technical skilling, community welfare, environmental stewardship, and workplace safety.
                </p>
              </Reveal>

              <div className="mt-8 flex flex-col gap-6">
                {csrPillars.map((pillar) => (
                  <div key={pillar.title} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 border border-zinc-200 mt-0.5">
                      <pillar.icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-zinc-900 tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-600 font-medium leading-relaxed">
                        {pillar.description}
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
      <section className="bg-white py-8 border-t border-b border-zinc-200">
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
      <section className="bg-white py-16 md:py-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b-2 border-zinc-900">
            <div className="max-w-2xl">
              <Reveal>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Action On The Ground
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
                  Our active CSR programs in regional manufacturing hubs.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="text-sm md:text-base text-zinc-600 max-w-lg leading-relaxed font-medium">
                From structured technical apprenticeships for young diploma engineers to local environmental afforestation drives, here is how Casilica actively contributes back to society.
              </p>
            </Reveal>
          </div>

          {/* Executive Editorial Row List */}
          <div className="divide-y divide-zinc-200 border-b border-zinc-200">
            {csrInitiatives.map((item) => (
              <div
                key={item.number}
                className="group relative flex flex-col lg:flex-row lg:items-center justify-between gap-6 py-8 px-4 sm:px-6 transition-all duration-300 hover:bg-zinc-50/80 border-l-4 border-transparent hover:border-zinc-900"
              >
                {/* Index & Category */}
                <div className="flex items-center gap-4 lg:w-1/4 shrink-0">
                  <span className="text-2xl font-black font-mono text-zinc-300 group-hover:text-zinc-900 transition-colors">
                    {item.number}
                  </span>
                  <span className="inline-block rounded-full bg-zinc-100 border border-zinc-200 px-3 py-1 text-[11px] font-bold text-zinc-700 uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>

                {/* Title & Narrative Explanation */}
                <div className="lg:w-3/4">
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-zinc-900 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Real Precision Engineering & Workplace Welfare (Cards with Complete Images) */}
      <section className="bg-zinc-50 py-16 md:py-24 border-b border-zinc-200">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="max-w-3xl mb-12">
            <Reveal>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Workforce First
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
                Safe & Empowering Work Environments.
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed font-medium">
                We ensure clean, safe, and supportive factory conditions for all manufacturing personnel.
              </p>
            </Reveal>
          </div>

          {/* Cards Grid featuring Stretched Complete Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-xl">
              <div>
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-zinc-100">
                  <Image
                    src="/product/IMG_1235.JPG"
                    alt="Precision Shop Floor & Safety Standards"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <h3 className="text-lg font-bold text-zinc-900 tracking-tight">
                    Workplace Safety
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 font-medium">
                    Strict PPE compliance and safety protocols across all shop floors.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-xl">
              <div>
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-zinc-100">
                  <Image
                    src="/product/IMG_1233.JPG"
                    alt="Technical Apprenticeships & Training"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <h3 className="text-lg font-bold text-zinc-900 tracking-tight">
                    Technical Skilling
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 font-medium">
                    Hands-on training in CNC fabrication, piping, and equipment assembly.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:border-zinc-400 hover:shadow-xl">
              <div>
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-zinc-100">
                  <Image
                    src="/product/IMG_1369.JPG"
                    alt="Worker Healthcare & Equal Opportunities"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 md:p-7">
                  <h3 className="text-lg font-bold text-zinc-900 tracking-tight">
                    Healthcare & Welfare
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 font-medium">
                    Medical coverage for workers and equal opportunity workplace policies.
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
          <div className="relative overflow-hidden rounded-3xl bg-zinc-50 border border-zinc-300 text-zinc-900 p-10 md:p-16 shadow-lg">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3 block">
                Partnering For Social Impact
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
                Interested in collaborating on community initiatives or technical training programs?
              </h2>
              <p className="mt-4 text-base text-zinc-600 leading-relaxed">
                We welcome partnerships with educational institutions, vocational training centers, NGOs, and industry associations to expand our skill development and social welfare footprint.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-primary-hover hover:scale-105"
                >
                  Contact CSR Committee
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-7 py-3.5 text-sm font-bold text-zinc-800 shadow-sm transition-all hover:bg-zinc-100"
                >
                  Learn About Our Facility
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
