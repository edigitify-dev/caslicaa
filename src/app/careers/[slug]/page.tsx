import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  MapPin,
} from "lucide-react";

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
      <section className="relative border-b border-zinc-200 bg-[#f5f7f4] pt-[calc(var(--site-header-height)+1.5rem)] pb-10 md:pt-[calc(var(--site-header-height)+2.5rem)] md:pb-14">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <Link
            href="/careers#open-positions"
            className="hover:text-primary focus-visible:outline-primary mb-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All openings
          </Link>
          <h1 className="max-w-4xl text-[clamp(2.25rem,4.5vw,4.5rem)] leading-[1.08] font-medium tracking-[-0.045em] text-zinc-950">
            {job.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-600 md:text-lg md:leading-8">
            {job.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-zinc-700">
            <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2">
              <MapPin aria-hidden="true" className="text-primary h-4 w-4" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2">
              <BriefcaseBusiness
                aria-hidden="true"
                className="text-primary h-4 w-4"
              />
              {job.type}
            </span>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#apply"
              className="bg-primary hover:bg-primary-hover focus-visible:outline-primary inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Apply for this role
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            {job.descriptionPdfUrl && (
              <a
                href={job.descriptionPdfUrl}
                download
                className="hover:border-primary hover:text-primary focus-visible:outline-primary inline-flex min-h-12 items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                Download job description
                <span className="text-xs font-normal text-zinc-500">PDF</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="relative bg-white py-10 md:py-14 lg:py-16">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-20">
            {/* Main Column */}
            <div className="space-y-12 lg:col-span-7">
              <Reveal>
                <EditorialSection
                  title="Responsibilities"
                  items={job.responsibilities}
                />
              </Reveal>

              <Reveal delay={0.1}>
                <EditorialSection
                  title="What you’ll bring"
                  items={job.requirements}
                />
              </Reveal>
            </div>

            <aside
              id="apply"
              aria-labelledby="apply-heading"
              className="scroll-mt-[calc(var(--site-header-height)+1.5rem)] rounded-2xl border border-zinc-200 bg-white shadow-[0_8px_40px_-16px_rgba(35,74,65,0.16)] lg:col-span-5"
            >
              <div className="rounded-t-2xl border-b border-zinc-200 bg-[#f5f7f4] p-6 sm:p-8">
                <h2
                  id="apply-heading"
                  className="text-2xl font-semibold tracking-tight text-zinc-950"
                >
                  Apply for this role
                </h2>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Share a few details and your CV. Our HR team will take it from
                  here.
                </p>
              </div>
              <div className="p-6 sm:p-8">
                <ApplicationForm jobSlug={job.slug} jobTitle={job.title} />
              </div>
            </aside>
          </div>

          {/* Other Roles */}
          {related.length > 0 && (
            <Reveal delay={0.2}>
              <section className="mt-20 border-t border-zinc-200 pt-10 md:pt-14">
                <div className="mb-7 md:mb-9">
                  <h3 className="text-2xl leading-tight font-medium tracking-tight text-zinc-900 md:text-3xl">
                    More opportunities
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
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section className="border-t border-zinc-200 pt-6">
      <div>
        <h2 className="text-2xl leading-tight font-medium tracking-tight text-zinc-900 md:text-[1.75rem]">
          {title}
        </h2>
      </div>
      <ul className="mt-5">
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
