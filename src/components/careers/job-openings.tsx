"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { CmsText } from "@/components/cms/content";
import type { JobOpening } from "@/config/jobs";

type Opening = Pick<
  JobOpening,
  "slug" | "title" | "department" | "location" | "type" | "summary"
>;

const selectClass =
  "min-h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-base text-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:text-sm";

export function JobOpenings({ jobs }: { jobs: Opening[] }) {
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const jobTitles = [...new Set(jobs.map((job) => job.title))].sort();
  const departments = [
    ...Array.from(
      new Set(
        jobs
          .map((job) => job.department)
          .filter((value) => value && value !== "Other"),
      ),
    ).sort(),
    "Other",
  ];
  const locations = [
    ...new Set(jobs.map((job) => job.location).filter(Boolean)),
  ].sort();
  const filtered = jobs.filter(
    (job) =>
      (!jobTitle || job.title === jobTitle) &&
      (!department || job.department === department) &&
      (!location || job.location === location),
  );
  const hasFilters = Boolean(jobTitle || department || location);
  function resetFilters() {
    setJobTitle("");
    setDepartment("");
    setLocation("");
  }

  return (
    <section
      id="open-positions"
      aria-labelledby="open-positions-heading"
      className="scroll-mt-[calc(var(--site-header-height)+1.5rem)] bg-[#f5f7f4] py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1800px] px-5 sm:px-6 md:px-12 lg:px-24">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="open-positions-heading"
              className="text-3xl font-medium tracking-[-0.04em] text-zinc-950 sm:text-4xl lg:text-5xl"
            >
              <CmsText>Open opportunities.</CmsText>
            </h2>
          </div>
        </div>

        {jobs.length > 0 && (
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <div>
                <label
                  htmlFor="job-title"
                  className="mb-2 block text-xs font-semibold text-zinc-700"
                >
                  <CmsText>Job title</CmsText>
                </label>
                <div className="relative">
                  <select
                    id="job-title"
                    value={jobTitle}
                    onChange={(event) => setJobTitle(event.target.value)}
                    className={`${selectClass} appearance-none pr-11 forced-colors:appearance-auto`}
                  >
                    <option value="">All job titles</option>
                    {jobTitles.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-zinc-500 forced-colors:hidden"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="job-department"
                  className="mb-2 block text-xs font-semibold text-zinc-700"
                >
                  <CmsText>Department</CmsText>
                </label>
                <div className="relative">
                  <select
                    id="job-department"
                    value={department}
                    onChange={(event) => setDepartment(event.target.value)}
                    className={`${selectClass} appearance-none pr-11 forced-colors:appearance-auto`}
                  >
                    <option value="">All departments</option>
                    {departments.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-zinc-500 forced-colors:hidden"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="job-location"
                  className="mb-2 block text-xs font-semibold text-zinc-700"
                >
                  <CmsText>Location</CmsText>
                </label>
                <div className="relative">
                  <select
                    id="job-location"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    className={`${selectClass} appearance-none pr-11 forced-colors:appearance-auto`}
                  >
                    <option value="">All locations</option>
                    {locations.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-zinc-500 forced-colors:hidden"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex min-h-16 items-center justify-between gap-3 py-3">
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-sm text-zinc-600"
          >
            {hasFilters
              ? filtered.length === 1
                ? "1 opening matching your filters"
                : `${filtered.length} openings matching your filters`
              : filtered.length === 1
                ? "1 opening available"
                : `${filtered.length} openings available`}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-primary focus-visible:outline-primary inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <ul className="grid gap-4 xl:grid-cols-2">
            {filtered.map((job) => (
              <li
                key={job.slug}
                className="group hover:border-primary/40 flex min-w-0 flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-colors sm:p-8"
              >
                <h3 className="text-xl leading-snug font-semibold tracking-tight text-zinc-950 sm:text-2xl">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="hover:text-primary focus-visible:outline-primary rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {job.title}
                  </Link>
                </h3>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BriefcaseBusiness
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    />
                    {job.type}
                  </span>
                </div>
                <p className="mt-5 mb-auto text-sm leading-7 text-zinc-600">
                  {job.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-5">
                  <Link
                    href={`/careers/${job.slug}`}
                    aria-label={`View details for ${job.title}`}
                    className="hover:text-primary focus-visible:outline-primary inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <CmsText>View role</CmsText>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/careers/${job.slug}#apply`}
                    aria-label={`Apply for ${job.title}`}
                    className="bg-primary hover:bg-primary-hover focus-visible:outline-primary inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <CmsText>Apply now</CmsText>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center">
            <Search
              aria-hidden="true"
              className="text-primary mx-auto mb-4 h-7 w-7"
            />
            <h3 className="text-xl font-semibold tracking-tight text-zinc-950">
              {jobs.length
                ? "No matching openings"
                : "No open positions right now"}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-zinc-600">
              {jobs.length
                ? "Try another keyword or clear your filters to see all available roles."
                : "You can still introduce yourself. Email your CV and the kind of role you are looking for to our HR team."}
            </p>
            {jobs.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="bg-primary hover:bg-primary-hover focus-visible:outline-primary mt-5 min-h-11 rounded-full px-6 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                See all openings
              </button>
            )}
          </div>
        )}

        <div className="border-primary/15 mt-8 flex flex-col justify-between gap-4 rounded-2xl border bg-[#eaf0e9] p-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="text-primary-dark text-base font-semibold">
              <CmsText>Can’t find the right fit?</CmsText>
            </h3>
            <p className="mt-1 text-sm leading-6 text-zinc-600">
              <CmsText>
                Send your CV and tell us where you could make a difference.
              </CmsText>
            </p>
          </div>
          <a
            href="mailto:hr@casilica.com?subject=Career%20opportunity%20at%20Casilica"
            className="text-primary-dark focus-visible:outline-primary inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            hr@casilica.com
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
