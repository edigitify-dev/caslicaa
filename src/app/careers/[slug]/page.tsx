import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";

import { ApplicationForm } from "@/components/careers/application-form";
import { Reveal } from "@/components/motion/reveal";
import { getJobs, getJobBySlug } from "@/lib/data-fetchers";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  const jobOpenings = await getJobs();
  return jobOpenings.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) return {};

  return {
    title: `${job.title} | Careers | ${siteConfig.name}`,
    description: job.summary,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) notFound();

  const jobOpenings = await getJobs();
  const related = jobOpenings.filter((item) => item.slug !== job.slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5 bg-primary-dark pb-14 pt-24 md:pb-20 md:pt-40">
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
          <Reveal>
            <Link
              href="/careers"
              className="group mb-10 inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Careers
            </Link>
          </Reveal>

          <div className="max-w-3xl">
            <Reveal delay={0.05}>
              <span className="mb-4 block text-sm font-bold uppercase tracking-wider text-primary-light">
                {job.department}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                {job.title}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 text-base lg:text-lg font-medium leading-relaxed text-zinc-400">
                {job.summary}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-10 grid max-w-3xl grid-cols-1 border-y border-white/15 sm:grid-cols-3">
                {[
                  { label: "Location", value: job.location },
                  { label: "Employment", value: job.type },
                  { label: "Team", value: job.department },
                ].map((detail, index) => (
                  <div
                    key={detail.label}
                    className={`py-4 sm:py-5 ${index > 0 ? "border-t border-white/15 sm:border-l sm:border-t-0 sm:pl-6" : "sm:pr-6"} ${index < 2 ? "sm:pr-6" : ""}`}
                  >
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      {detail.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium leading-relaxed text-white">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {job.descriptionPdfUrl && (
              <Reveal delay={0.25}>
                <a
                  href={job.descriptionPdfUrl}
                  download
                  className="mt-8 inline-flex min-h-14 items-center gap-4 rounded-lg border border-white bg-white px-6 py-4 text-base font-semibold text-primary-dark shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5 hover:border-primary-light hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <Download aria-hidden="true" className="h-5 w-5 text-primary" />
                  <span>Download job description</span>
                  <span className="rounded bg-primary-dark/5 px-2 py-1 text-[11px] font-bold tracking-[0.12em] text-primary-dark/70 uppercase">
                    PDF
                  </span>
                </a>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative bg-white py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Main Column */}
            <div className="lg:col-span-7">
              <Reveal>
                <EditorialSection
                  eyebrow="The role"
                  title="Responsibilities"
                  items={job.responsibilities}
                />
              </Reveal>

              <Reveal delay={0.1}>
                <EditorialSection
                  eyebrow="Your experience"
                  title={"What We're Looking For"}
                  items={job.requirements}
                />
              </Reveal>
            </div>

            {/* Sidebar: Apply */}
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="rounded-3xl border border-black/5 bg-zinc-50 p-6 md:p-8 lg:sticky lg:top-32">
                  <h3 className="mb-1 text-lg font-bold tracking-tight text-zinc-900">
                    Apply for this role
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-zinc-500">
                    Fill this in and attach your resume. We review every application.
                  </p>
                  <ApplicationForm jobSlug={job.slug} jobTitle={job.title} />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Other Roles */}
          {related.length > 0 && (
            <Reveal delay={0.2}>
              <section className="mt-20 border-t border-zinc-200 pt-10 md:pt-14">
                <div className="mb-7 md:mb-9">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                    More opportunities
                  </p>
                  <h3 className="text-2xl font-medium leading-tight tracking-tight text-zinc-900 md:text-3xl">
                    Other Open Roles
                  </h3>
                </div>
                <ul className="grid grid-cols-1 divide-y divide-zinc-200 border-y border-zinc-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/careers/${item.slug}`}
                        className="group flex h-full min-h-52 flex-col justify-between p-6 transition-colors hover:bg-crystal-50 focus-visible:bg-crystal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary md:p-8"
                      >
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                            {item.department}
                          </span>
                          <h4 className="mt-3 text-lg font-medium leading-snug tracking-tight text-zinc-900 transition-colors group-hover:text-primary md:text-xl">
                            {item.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                            {item.location}
                          </p>
                        </div>
                        <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                          Explore role
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}

function EditorialSection({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: string[];
}) {
  return (
    <section className="grid gap-6 border-t border-zinc-200 pt-7 xl:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] xl:gap-14 xl:pt-8">
      <div>
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-medium leading-tight tracking-tight text-zinc-900 md:text-[1.75rem]">
          {title}
        </h2>
      </div>
      <ul>
        {items.map((item) => (
          <li
            key={item}
            className="border-t border-zinc-200 py-4 text-[15px] leading-7 text-zinc-600 first:border-t-0 first:pt-0 xl:py-[1.125rem] xl:text-base"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
