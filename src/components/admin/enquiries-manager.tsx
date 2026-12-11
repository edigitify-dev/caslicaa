"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Inbox,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import {
  enquirySourceLabels,
  enquirySources,
  enquiryStatuses,
  type EnquiryRecord,
  type EnquiryStatus,
} from "@/lib/enquiries-shared";

type InboxResult = {
  items: EnquiryRecord[];
  total: number;
  page: number;
  pageSize: number;
};
const inputClass =
  "rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";
const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50";

export function EnquiriesManager() {
  const [result, setResult] = useState<InboxResult | null>(null);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [source, setSource] = useState("");
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const mutationLock = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams({
          q: query,
          status,
          source,
          page: String(page),
        });
        const response = await fetch(`/api/admin/enquiries?${params}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.error || "Could not load enquiries.");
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
              : "Could not load enquiries.",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [query, status, source, page, refresh]);

  async function updateStatus(item: EnquiryRecord, nextStatus: EnquiryStatus) {
    if (mutationLock.current) return;
    mutationLock.current = true;
    setSavingId(item.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/enquiries/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Could not update this enquiry.");
      setNotice(`Enquiry from ${item.name} marked ${nextStatus}.`);
      setRefresh((value) => value + 1);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not update this enquiry.",
      );
    } finally {
      mutationLock.current = false;
      setSavingId("");
    }
  }

  function find(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setQuery(search.trim());
  }
  async function deleteEnquiry(item: EnquiryRecord) {
    if (
      mutationLock.current ||
      !window.confirm(
        `Delete the enquiry from ${item.name}? This cannot be undone.`,
      )
    )
      return;
    mutationLock.current = true;
    setSavingId(item.id);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/enquiries/${item.id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok || data.deleted !== true)
        throw new Error(data.error || "Could not delete this enquiry.");
      setNotice("Enquiry deleted.");
      setRefresh((value) => value + 1);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not delete this enquiry.",
      );
    } finally {
      mutationLock.current = false;
      setSavingId("");
    }
  }
  const pages = result
    ? Math.max(1, Math.ceil(result.total / result.pageSize))
    : 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Enquiries
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Website enquiries from the contact page, floating button, and
            products.
          </p>
        </div>
        <button
          type="button"
          disabled={loading || !!savingId}
          onClick={() => setRefresh((value) => value + 1)}
          className={buttonClass}
        >
          <RefreshCw className="h-4 w-4" /> Refresh
        </button>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-4 xl:flex-row xl:items-end">
        <form
          onSubmit={find}
          role="search"
          className="flex flex-1 items-end gap-2"
        >
          <label className="flex flex-1 flex-col gap-2 text-sm font-medium text-zinc-700">
            Search enquiries
            <input
              type="search"
              value={search}
              maxLength={200}
              disabled={!!savingId}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Name, email, company or message"
              className={`${inputClass} w-full`}
            />
          </label>
          <button type="submit" disabled={!!savingId} className={buttonClass}>
            <Search className="h-4 w-4" />
            <span className="sr-only">Search</span>
          </button>
        </form>
        <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700">
          Status
          <select
            value={status}
            disabled={!!savingId}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            className={inputClass}
          >
            <option value="">All statuses</option>
            {enquiryStatuses.map((value) => (
              <option key={value} value={value}>
                {value[0].toUpperCase() + value.slice(1)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-zinc-700">
          Source
          <select
            value={source}
            disabled={!!savingId}
            onChange={(event) => {
              setSource(event.target.value);
              setPage(1);
            }}
            className={inputClass}
          >
            <option value="">All sources</option>
            {enquirySources.map((value) => (
              <option key={value} value={value}>
                {enquirySourceLabels[value]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <p>{error}</p>
          <button
            type="button"
            disabled={loading || !!savingId}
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
          <Loader2 className="h-4 w-4 animate-spin" /> Loading enquiries…
        </p>
      ) : (
        result && (
          <>
            <p className="text-sm text-zinc-500">
              {result.total} {result.total === 1 ? "enquiry" : "enquiries"}
              {query || status || source
                ? " matching your filters"
                : " received"}
            </p>
            {result.items.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center text-zinc-500">
                <Inbox className="mx-auto mb-3 h-8 w-8" />
                <p>No enquiries found.</p>
              </div>
            ) : (
              <section aria-label="Enquiry inbox" className="space-y-4">
                {result.items.map((item) => (
                  <article
                    key={item.id}
                    aria-label={`Enquiry from ${item.name}`}
                    className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-lg font-semibold break-words text-zinc-900">
                            {item.name}
                          </h2>
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.status === "new" ? "bg-primary/10 text-primary" : "bg-zinc-100 text-zinc-600"}`}
                          >
                            {item.status[0].toUpperCase() +
                              item.status.slice(1)}
                          </span>
                        </div>
                        {item.company && (
                          <p className="mt-1 text-sm break-words text-zinc-500">
                            {item.company}
                          </p>
                        )}
                        <p className="mt-2 text-xs text-zinc-500">
                          {enquirySourceLabels[item.source]} ·{" "}
                          <time dateTime={item.createdAt}>
                            {new Date(item.createdAt).toLocaleString("en-IN", {
                              timeZone: "Asia/Kolkata",
                            })}{" "}
                            IST
                          </time>
                        </p>
                      </div>
                      <label className="flex items-center gap-2 text-sm text-zinc-600">
                        <span className="sr-only">Status for {item.name}</span>
                        {savingId === item.id && (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        )}
                        <select
                          aria-label={`Status for ${item.name}`}
                          value={item.status}
                          disabled={!!savingId}
                          onChange={(event) =>
                            void updateStatus(
                              item,
                              event.target.value as EnquiryStatus,
                            )
                          }
                          className={inputClass}
                        >
                          {enquiryStatuses.map((value) => (
                            <option key={value} value={value}>
                              {value[0].toUpperCase() + value.slice(1)}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-y border-zinc-100 py-3 text-sm">
                      <a
                        href={`mailto:${item.email}`}
                        className="text-primary inline-flex min-w-0 items-center gap-2 break-all hover:underline"
                      >
                        <Mail className="h-4 w-4 shrink-0" />
                        {item.email}
                      </a>
                      {item.phone && (
                        <a
                          href={`tel:${item.phone.replace(/[^\d+]/g, "")}`}
                          className="text-primary inline-flex items-center gap-2 hover:underline"
                        >
                          <Phone className="h-4 w-4" />
                          {item.phone}
                        </a>
                      )}
                    </div>
                    <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-semibold text-zinc-500">
                          Topic
                        </dt>
                        <dd className="mt-1 break-words text-zinc-800">
                          {item.topic}
                        </dd>
                      </div>
                      {item.product && (
                        <div>
                          <dt className="text-xs font-semibold text-zinc-500">
                            Interested in
                          </dt>
                          <dd className="mt-1 break-words text-zinc-800">
                            {item.product}
                          </dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-xs font-semibold text-zinc-500">
                          Submitted from
                        </dt>
                        <dd className="mt-1 break-all text-zinc-600">
                          {item.pagePath}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-4 rounded-xl bg-zinc-50 p-4 text-sm leading-6 break-words whitespace-pre-wrap text-zinc-700">
                      {item.message}
                    </p>
                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        aria-label={`Delete enquiry from ${item.name}`}
                        disabled={!!savingId}
                        onClick={() => void deleteEnquiry(item)}
                        className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 className="h-4 w-4" /> Delete enquiry
                      </button>
                    </div>
                  </article>
                ))}
              </section>
            )}
            {pages > 1 && (
              <nav
                aria-label="Enquiry pages"
                className="flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  disabled={page === 1 || !!savingId}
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
                  disabled={page === pages || !!savingId}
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
