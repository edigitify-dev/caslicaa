"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownAZ,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  FilePenLine,
  Globe2,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import type { WebsitePage } from "@/lib/cms-shared";

type LibraryPage = Omit<WebsitePage, "fields"> & {
  fieldCount: number;
  sectionCount: number;
  publishedAt?: string | null;
  updatedAt?: string;
  hasDraft?: boolean;
  customized?: boolean;
};
export function PageLibrary({
  pages,
  storageError,
}: {
  pages: LibraryPage[];
  storageError: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All pages");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("default");
  const categories = [
    "All pages",
    ...new Set(pages.map((page) => page.category)),
  ];
  const filtered = pages
    .filter(
      (page) =>
        (category === "All pages" || page.category === category) &&
        (status === "all" ||
          (status === "draft" ? page.hasDraft : page.customized)) &&
        `${page.title} ${page.path} ${page.description}`
          .toLowerCase()
          .includes(query.toLowerCase()),
    )
    .sort((a, b) =>
      sort === "name"
        ? a.title.localeCompare(b.title)
        : sort === "updated"
          ? (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "")
          : 0,
    );

  return (
    <div className="mx-auto max-w-[1600px] space-y-8">
      <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
        <Globe2 className="h-3.5 w-3.5" /> Workspace{" "}
        <ChevronRight className="h-3 w-3" />
        <span className="text-zinc-700">Website pages</span>
      </div>
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
        <div>
          <div className="text-primary mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase">
            <span className="bg-primary h-1.5 w-1.5 rounded-full" /> Content
            studio
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Your website. In your hands.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500">
            Every page, one workspace. Update your story, refresh your images,
            and publish when you’re ready.
          </p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="hover:border-primary/40 hover:text-primary inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 shadow-sm transition"
        >
          Visit website <ArrowUpRight className="h-4 w-4" />
        </Link>
      </header>

      <section className="relative overflow-hidden rounded-3xl bg-[#153e35] p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -top-24 -right-16 h-80 w-80 rounded-full border-[55px] border-white/5" />
        <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
              <Sparkles className="h-5 w-5 text-emerald-200" />
            </div>
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                A little edit. A fresh impression.
              </h2>
              <p className="mt-2 max-w-md text-xs leading-6 text-emerald-100/65">
                Choose a page below, make it yours, and preview the result. Save
                a draft any time; publish to bring your changes to life.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/10 bg-white/5 py-5">
            {[
              { value: pages.length, label: "Page entries" },
              {
                value: pages.filter((page) => page.hasDraft).length,
                label: "With drafts",
              },
              {
                value: pages.filter((page) => page.customized).length,
                label: "Customized",
              },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-semibold tracking-tight">
                  {stat.value.toString().padStart(2, "0")}
                </div>
                <div className="mt-1.5 text-[10px] text-emerald-100/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {storageError && (
        <div
          role="status"
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-800"
        >
          {storageError}
        </div>
      )}

      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
          <div
            className="flex flex-wrap gap-1 rounded-xl border border-zinc-200/80 bg-white/70 p-1"
            aria-label="Page categories"
          >
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`rounded-lg px-3 py-2 text-[11px] font-semibold transition ${category === item ? "bg-[#153e35] text-white shadow-sm" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"}`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="relative w-full xl:w-64">
            <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-zinc-400" />
            <input
              aria-label="Search pages"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a page…"
              className="focus:border-primary focus:ring-primary/10 h-10 w-full rounded-xl border border-zinc-200 bg-white pr-9 pl-10 text-xs outline-none focus:ring-2"
            />
            {query && (
              <button
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-3 right-3 text-zinc-400"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-zinc-400">
            <span className="font-semibold text-zinc-700">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "page" : "pages"} in your workspace
          </p>
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1.5 text-zinc-400">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <select
                aria-label="Filter pages by status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="max-w-32 bg-transparent py-2 text-[11px] text-zinc-600 outline-none"
              >
                <option value="all">All statuses</option>
                <option value="draft">With drafts</option>
                <option value="customized">Customized</option>
              </select>
            </label>
            <label className="flex items-center gap-1.5 text-zinc-400">
              <ArrowDownAZ className="h-3.5 w-3.5" />
              <select
                aria-label="Sort pages"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="max-w-28 bg-transparent py-2 text-[11px] text-zinc-600 outline-none"
              >
                <option value="default">Page order</option>
                <option value="name">Name A–Z</option>
                <option value="updated">Last updated</option>
              </select>
            </label>
            <div className="flex rounded-lg border border-zinc-200 bg-white p-0.5">
              {(["grid", "list"] as const).map((mode) => (
                <button
                  key={mode}
                  aria-label={`${mode} view`}
                  aria-pressed={view === mode}
                  onClick={() => setView(mode)}
                  className={`rounded-md p-1.5 ${view === mode ? "bg-zinc-100 text-zinc-900" : "text-zinc-400"}`}
                >
                  {mode === "grid" ? (
                    <LayoutGrid className="h-3.5 w-3.5" />
                  ) : (
                    <List className="h-3.5 w-3.5" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
        {filtered.length ? (
          <div
            className={
              view === "grid"
                ? "grid gap-5 md:grid-cols-2 2xl:grid-cols-3"
                : "space-y-3"
            }
          >
            {filtered.map((page) => (
              <article
                key={page.id}
                className={`group hover:border-primary/30 hover:shadow-primary/5 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-[0_3px_15px_rgba(0,0,0,0.02)] transition hover:-translate-y-0.5 hover:shadow-lg ${view === "list" ? "flex items-center" : "flex flex-col"}`}
              >
                <Link
                  href={`/admin/pages/${page.id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={`relative block overflow-hidden bg-zinc-100 ${view === "grid" ? "aspect-[2.5/1] w-full border-b border-zinc-100" : "hidden h-28 w-40 shrink-0 sm:block"}`}
                >
                  <Image
                    src={page.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className={`object-cover transition duration-700 group-hover:scale-105 ${page.id === "shared" ? "object-contain p-8" : ""}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                  <span className="absolute bottom-3 left-4 rounded-md border border-white/20 bg-black/20 px-2 py-1 text-[9px] font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
                    {page.category}
                  </span>
                </Link>
                <div
                  className={`flex flex-1 flex-col p-5 ${view === "list" ? "gap-3 sm:flex-row sm:items-center sm:justify-between" : ""}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <Link
                        href={`/admin/pages/${page.id}`}
                        className="group-hover:text-primary text-base font-bold tracking-tight text-zinc-900 transition"
                      >
                        {page.title}
                      </Link>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold ${page.hasDraft ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}
                      >
                        {page.hasDraft ? (
                          <FilePenLine className="h-2.5 w-2.5" />
                        ) : (
                          <Check className="h-2.5 w-2.5" />
                        )}
                        {page.hasDraft ? "Draft changes" : "Live"}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-zinc-400">
                      {page.path === "*" ? "Across your website" : page.path}
                    </p>
                    {view === "grid" && (
                      <p className="mt-3 line-clamp-2 min-h-10 text-xs leading-5 text-zinc-500">
                        {page.description}
                      </p>
                    )}
                    {page.collection && (
                      <Link
                        href={page.collection.href}
                        className="text-primary mt-3 inline-flex items-center gap-1 text-[10px] font-semibold"
                      >
                        {page.collection.title}
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                  <div
                    className={`flex items-center justify-between gap-5 ${view === "grid" ? "mt-5 border-t border-zinc-100 pt-4" : ""}`}
                  >
                    <span className="text-[10px] text-zinc-400">
                      {page.sectionCount} sections · {page.fieldCount} fields
                    </span>
                    <Link
                      href={`/admin/pages/${page.id}`}
                      className="text-primary flex shrink-0 items-center gap-1.5 text-[11px] font-bold"
                    >
                      Edit page{" "}
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/70 px-6 py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-zinc-300" />
            <h3 className="mt-4 text-sm font-semibold">No pages found</h3>
            <p className="mt-2 text-xs text-zinc-500">
              Try another search or clear your filters.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("All pages");
                setStatus("all");
              }}
              className="text-primary mt-5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
      <p className="flex items-center justify-center gap-2 pb-4 text-[10px] text-zinc-400">
        <Check className="h-3 w-3" /> Your live website changes only when you
        publish.
      </p>
    </div>
  );
}
