"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Download,
  FileText,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import type { CareerApplicationRecord } from "@/lib/applications-shared";

type InboxResult = {
  items: CareerApplicationRecord[];
  total: number;
  page: number;
  pageSize: number;
};
const inputClass =
  "rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50";

export function ApplicationsManager() {
  const [result, setResult] = useState<InboxResult | null>(null);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const lock = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams({ q: query, page: String(page) });
        const response = await fetch(`/api/admin/applications?${params}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.error || "Could not load applications.");
        if (controller.signal.aborted) return;
        const lastPage = Math.max(1, Math.ceil(data.total / data.pageSize));
        if (page > lastPage) {
          setPage(lastPage);
          return;
        }
        setResult(data);
      } catch (error) {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error
              ? error.message
              : "Could not load applications.",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [query, page, refresh]);

  async function remove(item: CareerApplicationRecord) {
    if (
      lock.current ||
      !window.confirm(
        `Delete the application from ${item.name} for ${item.jobTitle}, including the uploaded CV? This cannot be undone.`,
      )
    )
      return;
    lock.current = true;
    setDeletingId(item.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/applications/${item.id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok || data.deleted !== true)
        throw new Error(data.error || "Could not delete this application.");
      setNotice("Application and CV deleted.");
      setRefresh((value) => value + 1);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not delete this application.",
      );
    } finally {
      lock.current = false;
      setDeletingId("");
    }
  }
  function find(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setQuery(search.trim());
  }
  const pages = result
    ? Math.max(1, Math.ceil(result.total / result.pageSize))
    : 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Career Applications
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Review applicants, download their CVs, and manage career
            submissions.
          </p>
        </div>
        <button
          type="button"
          disabled={loading || !!deletingId}
          onClick={() => setRefresh((value) => value + 1)}
          className={buttonClass}
        >
          <RefreshCw className="h-4 w-4" /> Refresh
        </button>
      </div>
      <form
        onSubmit={find}
        role="search"
        className="flex items-end gap-2 rounded-2xl border border-zinc-200 bg-white p-4"
      >
        <label className="flex min-w-0 flex-1 flex-col gap-2 text-sm font-medium text-zinc-700">
          Search applications
          <input
            type="search"
            value={search}
            maxLength={200}
            disabled={!!deletingId}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Name, email, role or message"
            className={`${inputClass} w-full`}
          />
        </label>
        <button type="submit" disabled={!!deletingId} className={buttonClass}>
          <Search className="h-4 w-4" />
          <span className="sr-only">Search</span>
        </button>
      </form>
      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <p>{error}</p>
          <button
            type="button"
            disabled={loading || !!deletingId}
            onClick={() => setRefresh((value) => value + 1)}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}
      {notice && (
        <p
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
        >
          {notice}
        </p>
      )}
      {loading ? (
        <p
          role="status"
          className="flex items-center justify-center gap-2 py-12 text-sm text-zinc-500"
        >
          <Loader2 className="h-4 w-4 animate-spin" /> Loading applications…
        </p>
      ) : (
        result && (
          <>
            <p className="text-sm text-zinc-500">
              {result.total}{" "}
              {result.total === 1 ? "application" : "applications"}
              {query ? " matching your search" : " received"}
            </p>
            {result.items.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center text-zinc-500">
                <FileText className="mx-auto mb-3 h-8 w-8" />
                <p>No applications found.</p>
              </div>
            ) : (
              <section
                aria-label="Career application inbox"
                className="space-y-4"
              >
                {result.items.map((item) => (
                  <article
                    key={item.id}
                    aria-label={`Application from ${item.name}`}
                    className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="text-lg font-semibold break-words text-zinc-900">
                          {item.name}
                        </h2>
                        <p className="text-primary mt-1 text-sm font-semibold break-words">
                          {item.jobTitle}
                        </p>
                        <p className="mt-2 text-xs text-zinc-500">
                          <time dateTime={item.createdAt}>
                            {new Date(item.createdAt).toLocaleString("en-IN", {
                              timeZone: "Asia/Kolkata",
                            })}{" "}
                            IST
                          </time>
                        </p>
                      </div>
                      <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600">
                        HR email: {item.hrEmailStatus}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-y border-zinc-100 py-3 text-sm">
                      <a
                        href={`mailto:${item.email}`}
                        className="text-primary inline-flex min-w-0 items-center gap-2 break-all hover:underline"
                      >
                        <Mail className="h-4 w-4 shrink-0" />
                        {item.email}
                      </a>
                      <a
                        href={`tel:${item.phone.replace(/[^\d+]/g, "")}`}
                        className="text-primary inline-flex items-center gap-2 hover:underline"
                      >
                        <Phone className="h-4 w-4" />
                        {item.phone}
                      </a>
                    </div>
                    {item.message && (
                      <p className="mt-4 rounded-xl bg-zinc-50 p-4 text-sm leading-6 break-words whitespace-pre-wrap text-zinc-700">
                        {item.message}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium break-all text-zinc-700">
                          {item.resumeFilename}
                        </p>
                        <p className="mt-1 text-xs text-zinc-500">
                          {Math.max(1, Math.ceil(item.resumeSize / 1024))} KB
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={`/api/admin/applications/${item.id}/resume`}
                          className={buttonClass}
                        >
                          <Download className="h-4 w-4" /> Download CV
                        </a>
                        <button
                          type="button"
                          aria-label={`Delete application from ${item.name}`}
                          disabled={!!deletingId}
                          onClick={() => void remove(item)}
                          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                        >
                          {deletingId === item.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}{" "}
                          Delete application
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            )}
            {pages > 1 && (
              <nav
                aria-label="Application pages"
                className="flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  disabled={page === 1 || !!deletingId}
                  onClick={() => setPage((value) => value - 1)}
                  className={buttonClass}
                >
                  Previous
                </button>
                <span className="text-sm text-zinc-500">
                  Page {page} of {pages}
                </span>
                <button
                  type="button"
                  disabled={page === pages || !!deletingId}
                  onClick={() => setPage((value) => value + 1)}
                  className={buttonClass}
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )
      )}
    </div>
  );
}
