import { StaticPageSeo } from "@/components/seo/static-page-seo";
import { createPageMetadata } from "@/lib/seo";
import { seoPages } from "@/config/seo-pages";
import { CmsImage as Image, CmsText } from "@/components/cms/content";

import type { Metadata } from "next";

import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { JobOpenings } from "@/components/careers/job-openings";
import { getJobs } from "@/lib/data-fetchers";

export const metadata: Metadata = createPageMetadata(
  seoPages.find((page) => page.path === "/careers")!,
);

export default async function CareersPage() {
  const jobOpenings = await getJobs();
  return (
    <>
      <StaticPageSeo path="/careers" />
      <section className="overflow-hidden bg-white pt-[calc(var(--site-header-height)+2rem)] pb-12 md:pt-[calc(var(--site-header-height)+3rem)] md:pb-16">
        <div className="mx-auto grid max-w-[1800px] items-center gap-10 px-5 sm:px-6 md:px-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-24">
          <div>
            <h1 className="max-w-3xl text-[clamp(2.75rem,5vw,5rem)] leading-[1.04] font-medium tracking-[-0.055em] text-zinc-950">
              <CmsText>The next five years are</CmsText>{" "}
              <span className="text-primary">
                <CmsText>ours to build.</CmsText>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 md:text-lg">
              <CmsText>
                Join a growing engineering company where the work is real, the
                scope is still being written, and you can help shape what comes
                next.
              </CmsText>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#open-positions"
                className="group bg-primary hover:bg-primary-hover focus-visible:outline-primary inline-flex min-h-12 items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <CmsText>Explore open roles</CmsText>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="#why-join-us"
                className="hover:text-primary focus-visible:outline-primary inline-flex min-h-12 items-center gap-2 px-2 text-sm font-semibold text-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <CmsText>Life at Casilica</CmsText>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-7 flex flex-wrap items-center gap-2 text-sm text-zinc-600">
              <span
                aria-hidden="true"
                className="bg-primary h-2 w-2 rounded-full"
              />
              <span className="font-semibold text-zinc-900">
                {jobOpenings.length}
              </span>
              {jobOpenings.length === 1 ? "open position" : "open positions"}
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-zinc-100 lg:aspect-[1.1/1]">
            <Image
              src="/banner/csr-training-india-v1.webp"
              alt="Apprentices learning industrial automation in a technical training workshop"
              fill
              preload
              unoptimized
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-6 pt-20 pb-7 sm:px-8">
              <p className="max-w-xs text-xl leading-snug font-medium tracking-tight text-white sm:text-2xl">
                <CmsText>Good engineering starts with curious people.</CmsText>
              </p>
            </div>
          </div>
        </div>
      </section>

      <JobOpenings
        jobs={jobOpenings.map(
          ({ slug, title, department, location, type, summary }) => ({
            slug,
            title,
            department,
            location,
            type,
            summary,
          }),
        )}
      />

      <section
        id="why-join-us"
        aria-labelledby="why-join-us-heading"
        className="scroll-mt-[calc(var(--site-header-height)+1.5rem)] bg-white py-16 md:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1800px] gap-8 px-5 sm:px-6 md:px-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-24">
          <Reveal>
            <h2
              id="why-join-us-heading"
              className="max-w-md text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl"
            >
              <CmsText>
                This is a growing company. That&apos;s the whole pitch.
              </CmsText>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-zinc-600 md:text-lg">
              <p>
                <CmsText>
                  We&apos;re not a hundred-year-old name with a settled
                  organisation chart and a slow clock. Casilica is twelve years
                  old, growing in double digits, and still deciding what its
                  next five years look like. If that sounds unstable, it
                  isn&apos;t, it means the work is real, the scope is still
                  being written, and the people in the room right now are the
                  ones who&apos;ll define what this company becomes.
                </CmsText>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="how-we-work-heading"
        className="relative overflow-hidden bg-zinc-50 py-16 md:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="bg-primary/10 pointer-events-none absolute -top-40 -right-40 h-[420px] w-[420px] rounded-full blur-[120px]"
        />
        <div className="relative mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Reveal>
            <div className="mb-10 max-w-3xl md:mb-14">
              <h2
                id="how-we-work-heading"
                className="text-3xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl"
              >
                <CmsText>Built to move, not to settle.</CmsText>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 md:text-lg">
                <CmsText>
                  We don&apos;t have tenure ladders or seats you grow old in.
                  Roles here expand because the company is expanding, which
                  means the people in them have to expand too.
                </CmsText>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-primary-dark relative grid overflow-hidden border-y border-white/10 text-white md:grid-cols-[0.7fr_1.3fr]">
              <div className="relative flex min-h-48 flex-col justify-end overflow-hidden border-b border-white/10 p-6 sm:p-9 md:border-r md:border-b-0 md:p-10 lg:p-12">
                <p className="relative z-10 max-w-[14ch] text-xl leading-snug font-medium tracking-tight text-white/75 sm:text-2xl">
                  <CmsText>Impact is what moves us forward.</CmsText>
                </p>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-9 md:p-10 lg:p-14">
                <p className="max-w-4xl text-left text-[clamp(2rem,4.5vw,4.5rem)] leading-[1.08] font-medium tracking-[-0.045em] text-balance">
                  <CmsText>We measure</CmsText>{" "}
                  <span className="text-primary-light">
                    <CmsText>contribution</CmsText>
                  </span>
                  <CmsText>, not attendance;</CmsText>{" "}
                  <span className="text-primary-light">
                    <CmsText>output</CmsText>
                  </span>
                  <CmsText>, not seniority.</CmsText>
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 grid gap-5 text-base leading-relaxed text-zinc-600 md:grid-cols-2 md:gap-10 md:text-lg">
              <p>
                <CmsText>
                  That&apos;s deliberate: a company growing the way we are
                  can&apos;t afford to carry weight it isn&apos;t getting lift
                  from.
                </CmsText>
              </p>
              <p>
                <CmsText>
                  What that means in practice, ownership comes early, decisions
                  move fast, and the ceiling on a role is set by the person in
                  it, not by a job description. It also means this isn&apos;t
                  the place for someone looking for a fixed lane and a quiet
                  decade. We&apos;re honest about that upfront, because the
                  people who do well here are the ones who wanted exactly this.
                </CmsText>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="hiring-process-heading"
        className="bg-white py-16 md:py-20"
      >
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <h2
            id="hiring-process-heading"
            className="text-3xl font-medium tracking-tight text-zinc-950 sm:text-4xl"
          >
            <CmsText>A straightforward way to apply.</CmsText>
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {[
              {
                number: "01",
                title: "Find your fit",
                description:
                  "Explore our openings and read the responsibilities and experience for each role.",
              },
              {
                number: "02",
                title: "Introduce yourself",
                description:
                  "Share your contact details and CV. Add a short note if there is more you would like us to know.",
              },
              {
                number: "03",
                title: "Let’s start a conversation",
                description:
                  "Our HR team reviews your application and gets in touch if your experience fits the role.",
              },
            ].map((step) => (
              <li key={step.number} className="border-t border-zinc-200 pt-6">
                <span className="text-primary text-sm font-semibold">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
                  <CmsText>{step.title}</CmsText>
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  <CmsText>{step.description}</CmsText>
                </p>
              </li>
            ))}
          </ol>
          <a
            href="#open-positions"
            className="bg-primary hover:bg-primary-hover focus-visible:outline-primary mt-9 inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <CmsText>Find your role</CmsText>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
