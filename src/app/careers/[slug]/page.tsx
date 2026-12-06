import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";

import { ApplicationForm } from "@/components/careers/application-form";
import { Reveal } from "@/components/motion/reveal";
import { getJobs, getJobBySlug } from "@/lib/data-fetchers";
import { createPageMetadata } from "@/lib/seo";
import { detailPageSchema } from "@/lib/seo-schemas";
import { JsonLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) return {};

  return createPageMetadata({
    path: `/careers/${slug}`,
    title: `${job.title} | Careers`,
    description: job.summary,
  });
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Jobs are managed in the CMS and read without caching. Wait for a request
  // so a failed build-time database read cannot turn this into a static route.
  await connection();
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) notFound();

  const jobOpenings = await getJobs();
  const related = jobOpenings
    .filter((item) => item.slug !== job.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={detailPageSchema(`/careers/${slug}`, job.title, job.summary, {
          name: "Careers",
          path: "/careers",
        })}
      />
      {/* Hero */}
      <section className="bg-primary-dark relative overflow-hidden border-b border-white/5 pt-24 pb-14 md:pt-40 md:pb-20">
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
            <Reveal delay={0.1}>
              <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {job.title}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 text-base leading-relaxed font-medium text-zinc-400 lg:text-lg">
                {job.summary}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-10 grid max-w-3xl grid-cols-1 border-y border-white/15 sm:grid-cols-2">
                {[
                  { label: "Location", value: job.location },
                  { label: "Employment", value: job.type },
                ].map((detail, index) => (
                  <div
                    key={detail.label}
                    className={`py-4 sm:py-5 ${index > 0 ? "border-t border-white/15 sm:border-t-0 sm:border-l sm:pl-6" : "sm:pr-6"} ${index < 2 ? "sm:pr-6" : ""}`}
                  >
                    <dt className="text-[10px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                      {detail.label}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed font-medium text-white">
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
                  className="text-primary-dark hover:border-primary-light hover:bg-primary-light mt-8 inline-flex min-h-14 items-center gap-4 rounded-lg border border-white bg-white px-6 py-4 text-base font-semibold shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <Download
                    aria-hidden="true"
                    className="text-primary h-5 w-5"
                  />
                  <span>Download job description</span>
                  <span className="bg-primary-dark/5 text-primary-dark/70 rounded px-2 py-1 text-[11px] font-bold tracking-[0.12em] uppercase">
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
                    Fill this in and attach your resume. We review every
                    application.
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
                  <h3 className="text-2xl leading-tight font-medium tracking-tight text-zinc-900 md:text-3xl">
                    Other Open Roles
                  </h3>
                </div>
                <ul className="grid grid-cols-1 divide-y divide-zinc-200 border-y border-zinc-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/careers/${item.slug}`}
                        className="group hover:bg-crystal-50 focus-visible:bg-crystal-50 focus-visible:ring-primary flex h-full min-h-52 flex-col justify-between p-6 transition-colors focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset md:p-8"
                      >
                        <div>
                          <h4 className="group-hover:text-primary text-lg leading-snug font-medium tracking-tight text-zinc-900 transition-colors md:text-xl">
                            {item.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                            {item.location}
                          </p>
                        </div>
                        <span className="text-primary mt-8 inline-flex items-center gap-2 text-sm font-semibold">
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
        <p className="text-primary mb-2 text-[10px] font-semibold tracking-[0.18em] uppercase">
          {eyebrow}
        </p>
        <h2 className="text-2xl leading-tight font-medium tracking-tight text-zinc-900 md:text-[1.75rem]">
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
