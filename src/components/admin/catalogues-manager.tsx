"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  FolderOpen,
  Loader2,
  RefreshCw,
  Trash2,
  Upload,
  UsersRound,
} from "lucide-react";

type CatalogueData = {
  products: {
    id: string;
    title: string;
    filename: string | null;
    catalogues: {
      id: string;
      label: string;
      specifications: string;
      filename: string;
    }[];
  }[];
  requests: {
    id: string;
    productTitle: string;
    name: string;
    company: string;
    email: string;
    emailVerifiedAt: string | null;
    phone: string;
    createdAt: string;
    downloadedAt: string | null;
    catalogueLabel: string;
    catalogueSpecifications: string;
    whatsappConsent: boolean;
    customerEmailDeliveryStatus: string;
    customerEmailDeliveredAt: string | null;
    whatsappDeliveryStatus: string;
    whatsappDeliveredAt: string | null;
    salesEmailDeliveryStatus: string;
    salesEmailDeliveredAt: string | null;
  }[];
  hasMore: boolean;
  emailVerificationConfigured: boolean;
};

export function CataloguesManager() {
  const [data, setData] = useState<CatalogueData | null>(null);
  const [page, setPage] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const [productId, setProductId] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const lock = useRef(false);
  const busy = saving !== null;
  function reload() {
    setLoading(true);
    setRefresh((value) => value + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    void fetch(`/api/admin/catalogues?page=${page}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error);
        if (!controller.signal.aborted) {
          setData(result);
          setError("");
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error
              ? error.message
              : "Could not load catalogues.",
          );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [page, refresh]);

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current || !selectedFile || !productId) return;
    lock.current = true;
    const form = event.currentTarget;
    setSaving("upload");
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/catalogues", {
        method: "POST",
        body: new FormData(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      (form.elements.namedItem("label") as HTMLInputElement).value = "";
      (form.elements.namedItem("specifications") as HTMLInputElement).value =
        "";
      (form.elements.namedItem("file") as HTMLInputElement).value = "";
      setSelectedFile(null);
      setNotice("Catalogue added. Visitors can choose it on the product page.");
      reload();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      lock.current = false;
      setSaving(null);
    }
  }

  async function remove(productId: string, catalogueId: string, label: string) {
    if (lock.current || !window.confirm(`Remove “${label}” from this product?`))
      return;
    lock.current = true;
    setSaving(catalogueId);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        `/api/admin/catalogues?productId=${encodeURIComponent(productId)}&catalogueId=${encodeURIComponent(catalogueId)}`,
        { method: "DELETE" },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setNotice("Catalogue removed from the website.");
      reload();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Removal failed.");
    } finally {
      lock.current = false;
      setSaving(null);
    }
  }

  async function deleteLead(request: CatalogueData["requests"][number]) {
    if (
      lock.current ||
      !window.confirm(
        `Permanently delete the downloader details for ${request.name}? This removes the record from the database.`,
      )
    )
      return;
    lock.current = true;
    setSaving(`lead:${request.id}`);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        `/api/admin/catalogues/requests/${request.id}`,
        { method: "DELETE" },
      );
      const result = await response.json();
      if (!response.ok && response.status !== 404)
        throw new Error(result.error || "Could not delete downloader details.");
      setData((current) =>
        current
          ? {
              ...current,
              requests: current.requests.filter(
                (item) => item.id !== request.id,
              ),
            }
          : current,
      );
      setNotice("Downloader details permanently deleted from the database.");
      if (data?.requests.length === 1 && page > 0) {
        setLoading(true);
        setPage(page - 1);
      } else reload();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not delete downloader details.",
      );
    } finally {
      lock.current = false;
      setSaving(null);
    }
  }

  async function retryDelivery(request: CatalogueData["requests"][number]) {
    if (lock.current) return;
    lock.current = true;
    setSaving(`delivery:${request.id}`);
    setError("");
    setNotice("");
    try {
      const response = await fetch(
        `/api/admin/catalogues/requests/${request.id}/delivery`,
        { method: "POST" },
      );
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Could not retry delivery.");
      setNotice("Catalogue delivery attempts updated.");
      reload();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not retry delivery.",
      );
    } finally {
      lock.current = false;
      setSaving(null);
    }
  }

  const button =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40";
  const ready =
    data?.products.filter((product) => product.catalogues.length > 0).length ??
    0;
  const catalogueCount =
    data?.products.reduce(
      (count, product) => count + product.catalogues.length,
      0,
    ) ?? 0;
  const selectedProduct = data?.products.find(
    (product) => product.id === productId,
  );

  return (
    <div className="mx-auto max-w-[1440px] space-y-7 pb-8 sm:space-y-8">
      <header className="flex flex-wrap items-start justify-between gap-5 pt-2 sm:items-center">
        <div>
          <p className="text-primary mb-2 text-xs font-semibold tracking-[0.16em] uppercase">
            Product resources
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Catalogues & leads
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">
            Keep your product PDFs up to date and see who is interested in your
            equipment.
          </p>
        </div>
        <button
          type="button"
          disabled={busy || loading}
          onClick={reload}
          className={button}
        >
          <RefreshCw
            aria-hidden="true"
            className={`size-4 ${loading ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </header>
      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
        >
          <span>{error}</span>
          <button
            type="button"
            disabled={busy || loading}
            onClick={reload}
            className="font-semibold underline underline-offset-4"
          >
            Try again
          </button>
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm leading-6 text-emerald-800"
        >
          <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          {notice}
        </div>
      )}
      {!data && loading && (
        <div
          role="status"
          className="flex min-h-64 items-center justify-center gap-3 rounded-3xl border border-zinc-200 bg-white text-sm text-zinc-500"
        >
          <Loader2 className="size-5 animate-spin" />
          Loading catalogues…
        </div>
      )}
      {data && (
        <>
          {!data.emailVerificationConfigured && (
            <p
              role="status"
              className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-900"
            >
              Email verification is not configured. Set BREVO_API_KEY and
              BREVO_SENDER_EMAIL on the server before visitors can complete
              catalogue downloads.
            </p>
          )}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5">
            {[
              {
                label: "Products",
                value: data.products.length,
                icon: FolderOpen,
              },
              {
                label: "Catalogues uploaded",
                value: catalogueCount,
                icon: FileText,
              },
              {
                label: "Awaiting a PDF",
                value: data.products.length - ready,
                icon: Upload,
              },
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl border border-zinc-200/80 bg-white px-5 py-5 shadow-sm"
              >
                <span className="text-primary flex size-11 shrink-0 items-center justify-center rounded-xl bg-zinc-50">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-2xl leading-none font-semibold text-zinc-900 tabular-nums">
                    {value}
                  </p>
                  <p className="mt-2 text-xs text-zinc-500">{label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid items-stretch gap-6 xl:grid-cols-2">
            <section
              aria-labelledby="upload-heading"
              className="min-w-0 overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-sm"
            >
              <div className="border-b border-zinc-100 p-6 sm:p-7">
                <span className="text-primary bg-primary/5 mb-4 flex size-10 items-center justify-center rounded-xl">
                  <Upload aria-hidden="true" className="size-5" />
                </span>
                <h2
                  id="upload-heading"
                  className="text-xl font-semibold tracking-tight text-zinc-900"
                >
                  Add a product catalogue
                </h2>
                <p className="mt-1.5 max-w-lg text-sm leading-6 text-zinc-500">
                  Create a named PDF option customers can choose from on the
                  product page.
                </p>
              </div>
              <form onSubmit={upload} className="grid gap-5 p-6 sm:p-7">
                <label className="block text-sm font-medium text-zinc-700">
                  Product
                  <span className="relative mt-2.5 block">
                    <select
                      name="productId"
                      required
                      value={productId}
                      disabled={busy || loading}
                      onChange={(event) => setProductId(event.target.value)}
                      className="focus:border-primary focus:ring-primary/10 h-14 w-full min-w-0 appearance-none truncate rounded-xl border border-zinc-200 bg-white py-3 pr-12 pl-4 text-sm text-zinc-800 transition-shadow outline-none focus:ring-4 disabled:opacity-50"
                    >
                      <option value="">Select a product</option>
                      {data.products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.title}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-zinc-400"
                    />
                  </span>
                </label>
                {selectedProduct && selectedProduct.catalogues.length > 0 && (
                  <p className="-mt-2 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs leading-5 text-emerald-800">
                    <FileText
                      aria-hidden="true"
                      className="size-3.5 shrink-0"
                    />
                    <span className="min-w-0">
                      {selectedProduct.catalogues.length} catalogue option
                      {selectedProduct.catalogues.length === 1 ? "" : "s"}{" "}
                      already available.
                    </span>
                  </p>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-zinc-700">
                    Catalogue name
                    <input
                      name="label"
                      required
                      maxLength={150}
                      placeholder="e.g. 50 Hz model"
                      disabled={busy || loading}
                      className="focus:border-primary mt-2 h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-sm transition-colors outline-none"
                    />
                  </label>
                  <label className="block text-sm font-medium text-zinc-700">
                    Specifications{" "}
                    <span className="font-normal text-zinc-400">
                      (optional)
                    </span>
                    <input
                      name="specifications"
                      maxLength={300}
                      placeholder="e.g. 400 V · 3 phase · 60 kg/h"
                      disabled={busy || loading}
                      className="focus:border-primary mt-2 h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-sm transition-colors outline-none"
                    />
                  </label>
                </div>
                <div>
                  <p
                    id="pdf-label"
                    className="mb-2.5 text-sm font-medium text-zinc-700"
                  >
                    Catalogue PDF
                  </p>
                  <label
                    className={`focus-within:border-primary focus-within:ring-primary/10 relative flex min-h-36 flex-col items-center justify-center rounded-2xl border border-dashed px-5 py-5 text-center transition-colors focus-within:ring-4 ${busy || loading ? "cursor-not-allowed border-zinc-200 bg-zinc-50 opacity-50" : "hover:border-primary/40 hover:bg-primary/[0.03] cursor-pointer border-zinc-300 bg-zinc-50/50"}`}
                  >
                    <input
                      aria-labelledby="pdf-label"
                      name="file"
                      type="file"
                      accept="application/pdf,.pdf"
                      required
                      disabled={busy || loading}
                      className="sr-only"
                      onChange={(event) => {
                        const file = event.target.files?.[0] ?? null;
                        if (
                          file &&
                          (file.type !== "application/pdf" ||
                            file.size > 10 * 1024 * 1024 ||
                            file.size < 5)
                        ) {
                          setError("Choose a PDF file up to 10 MB.");
                          event.target.value = "";
                          setSelectedFile(null);
                          return;
                        }
                        setSelectedFile(file);
                        setError("");
                      }}
                    />
                    <span className="text-primary mb-2.5 flex size-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-zinc-200/80">
                      <FileText aria-hidden="true" className="size-4.5" />
                    </span>
                    <span className="max-w-full text-sm font-semibold break-all text-zinc-800">
                      {selectedFile?.name || "Choose a PDF file"}
                    </span>
                    <span className="mt-1 text-xs text-zinc-500">
                      {selectedFile
                        ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB · Click to replace`
                        : "PDF only · Up to 10 MB · Click to browse"}
                    </span>
                  </label>
                </div>
                <button
                  disabled={busy || loading || !productId || !selectedFile}
                  className="bg-primary hover:bg-primary-hover focus-visible:outline-primary inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-40 sm:w-fit sm:justify-self-end"
                >
                  {saving === "upload" ? (
                    <Loader2
                      aria-hidden="true"
                      className="size-4 animate-spin"
                    />
                  ) : (
                    <Upload aria-hidden="true" className="size-4" />
                  )}
                  {saving === "upload"
                    ? "Uploading catalogue…"
                    : "Add catalogue"}
                </button>
              </form>
            </section>

            <section
              aria-labelledby="library-heading"
              className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-sm xl:h-[740px]"
            >
              <div className="shrink-0 border-b border-zinc-100 p-6 sm:p-8 xl:h-[224px]">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <span className="text-primary bg-primary/5 flex size-11 items-center justify-center rounded-2xl">
                    <FolderOpen aria-hidden="true" className="size-5" />
                  </span>
                  <span className="shrink-0 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-500">
                    {ready} / {data.products.length} ready
                  </span>
                </div>
                <h2
                  id="library-heading"
                  className="text-xl font-semibold tracking-tight text-zinc-900"
                >
                  Catalogue library
                </h2>
                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  Each option appears in that product’s download selector.
                </p>
              </div>
              <ul
                tabIndex={0}
                aria-label="Product catalogue list"
                className="focus-visible:outline-primary min-h-0 flex-1 divide-y divide-zinc-100 overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2"
              >
                {data.products.map((product) => (
                  <li key={product.id} className="px-6 py-5 sm:px-8">
                    <div className="flex flex-wrap items-center gap-4">
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${product.catalogues.length ? "bg-emerald-50 text-emerald-700" : "bg-zinc-50 text-zinc-400"}`}
                      >
                        <FileText aria-hidden="true" className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1 basis-40">
                        <p className="text-sm leading-6 font-semibold text-zinc-800">
                          {product.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 break-all text-zinc-400">
                          {product.catalogues.length
                            ? `${product.catalogues.length} catalogue option${product.catalogues.length === 1 ? "" : "s"}`
                            : "No catalogues uploaded"}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Link
                          href={`/admin/products/${product.id}#catalogue-upload`}
                          aria-label={`Manage catalogue for ${product.title}`}
                          className="focus-visible:outline-primary inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-200 px-3 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-50 focus-visible:outline-2"
                        >
                          <span>Manage</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5"
                          />
                        </Link>
                      </div>
                    </div>
                    {product.catalogues.length > 0 && (
                      <ul className="mt-4 space-y-2 border-l border-zinc-200 pl-4">
                        {product.catalogues.map((catalogue) => (
                          <li
                            key={catalogue.id}
                            className="flex items-center gap-3 rounded-xl bg-zinc-50 px-3 py-2.5"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-semibold text-zinc-700">
                                {catalogue.label}
                              </p>
                              <p className="truncate text-[11px] text-zinc-400">
                                {catalogue.specifications || catalogue.filename}
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={busy || loading}
                              onClick={() =>
                                void remove(
                                  product.id,
                                  catalogue.id,
                                  catalogue.label,
                                )
                              }
                              aria-label={`Remove ${catalogue.label} for ${product.title}`}
                              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                            >
                              {saving === catalogue.id ? (
                                <Loader2
                                  aria-hidden="true"
                                  className="size-4 animate-spin"
                                />
                              ) : (
                                <Trash2 aria-hidden="true" className="size-4" />
                              )}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              {!data.products.length && (
                <p className="px-8 py-12 text-center text-sm text-zinc-500">
                  Add a product before uploading a catalogue.
                </p>
              )}
            </section>
          </div>

          <section
            aria-labelledby="leads-heading"
            className="min-w-0 overflow-hidden rounded-3xl border border-zinc-200/80 bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-4 border-b border-zinc-100 px-6 py-6 sm:px-8">
              <span className="text-primary bg-primary/5 flex size-11 items-center justify-center rounded-xl">
                <UsersRound aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2
                  id="leads-heading"
                  className="text-xl font-semibold tracking-tight text-zinc-900"
                >
                  Downloader details
                </h2>
                <p className="mt-1.5 text-sm text-zinc-500">
                  Contact details submitted with catalogue requests, newest
                  first.
                </p>
              </div>
              <div className="ml-auto flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-600">
                  {data.requests.length} on this page
                </span>
                <a href="/api/admin/catalogues/export" className={button}>
                  <Download aria-hidden="true" className="size-4" />
                  Export all to Excel
                </a>
              </div>
            </div>
            {data.requests.length ? (
              <ul
                aria-label={`Catalogue requests, page ${page + 1}`}
                className="space-y-3 p-4 sm:p-6"
              >
                {data.requests.map((request) => (
                  <li
                    key={request.id}
                    className="rounded-2xl border border-zinc-200/80 p-4 transition-colors hover:border-zinc-300 sm:p-5"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="bg-primary/5 text-primary flex size-11 shrink-0 items-center justify-center rounded-xl text-base font-semibold">
                          {request.name.trim().charAt(0).toUpperCase() || "?"}
                        </span>
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-zinc-900">
                            {request.name}
                          </h3>
                          <p className="mt-0.5 truncate text-sm text-zinc-500">
                            {request.company}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                        <p className="text-xs text-zinc-500">
                          Requested{" "}
                          {new Date(request.createdAt).toLocaleString("en-IN", {
                            timeZone: "Asia/Kolkata",
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                        <button
                          type="button"
                          disabled={busy || loading}
                          onClick={() => void retryDelivery(request)}
                          aria-label={`Retry catalogue delivery for ${request.name}`}
                          className="text-primary hover:bg-primary/5 inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40"
                        >
                          {saving === `delivery:${request.id}` ? (
                            <Loader2
                              aria-hidden="true"
                              className="size-3.5 animate-spin"
                            />
                          ) : (
                            <RefreshCw
                              aria-hidden="true"
                              className="size-3.5"
                            />
                          )}
                          {saving === `delivery:${request.id}`
                            ? "Retrying…"
                            : "Retry delivery"}
                        </button>
                        <button
                          type="button"
                          disabled={busy || loading}
                          onClick={() => void deleteLead(request)}
                          aria-label={`Delete downloader details for ${request.name}`}
                          className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:opacity-40"
                        >
                          {saving === `lead:${request.id}` ? (
                            <Loader2
                              aria-hidden="true"
                              className="size-3.5 animate-spin"
                            />
                          ) : (
                            <Trash2 aria-hidden="true" className="size-3.5" />
                          )}
                          {saving === `lead:${request.id}`
                            ? "Deleting…"
                            : "Delete"}
                        </button>
                      </div>
                    </div>

                    <dl className="mt-4 grid gap-3 rounded-xl bg-zinc-50/80 p-4 sm:grid-cols-2 xl:grid-cols-4">
                      <div className="min-w-0">
                        <dt className="text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                          Product
                        </dt>
                        <dd className="mt-1.5 text-sm leading-5 font-medium text-zinc-700">
                          {request.productTitle}
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                          Catalogue option
                        </dt>
                        <dd className="mt-1.5 text-sm leading-5 font-medium text-zinc-700">
                          {request.catalogueLabel}
                        </dd>
                        {request.catalogueSpecifications && (
                          <dd className="mt-0.5 text-xs leading-5 text-zinc-500">
                            {request.catalogueSpecifications}
                          </dd>
                        )}
                      </div>
                      <div className="min-w-0">
                        <dt className="text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                          Email
                        </dt>
                        <dd className="mt-1.5 text-sm leading-5 break-all text-zinc-700">
                          {request.email}
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                          Mobile number
                        </dt>
                        <dd className="mt-1.5 text-sm leading-5 text-zinc-700">
                          {request.phone}
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                          Request status
                        </dt>
                        <dd className="mt-1.5 flex flex-wrap gap-1.5">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ${request.emailVerifiedAt ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}
                          >
                            {request.emailVerifiedAt
                              ? "Email verified"
                              : "Verification pending"}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${request.downloadedAt ? "bg-emerald-50 text-emerald-700" : "bg-zinc-200/70 text-zinc-600"}`}
                          >
                            {request.downloadedAt && (
                              <Check aria-hidden="true" className="size-3" />
                            )}
                            {request.downloadedAt
                              ? "Downloaded"
                              : "Not downloaded"}
                          </span>
                        </dd>
                      </div>
                      <div className="min-w-0 sm:col-span-2 xl:col-span-4">
                        <dt className="text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                          Delivery status
                        </dt>
                        <dd className="mt-2 flex flex-wrap gap-1.5">
                          {[
                            [
                              "Email to customer",
                              request.customerEmailDeliveryStatus,
                            ],
                            [
                              "WhatsApp",
                              request.whatsappConsent
                                ? request.whatsappDeliveryStatus
                                : "not_consented",
                            ],
                            [
                              "Email to sales",
                              request.salesEmailDeliveryStatus,
                            ],
                          ].map(([channel, status]) => (
                            <span
                              key={channel}
                              title={`${channel}: ${status}`}
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${status === "sent" ? "bg-emerald-50 text-emerald-700" : status === "failed" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-800"}`}
                            >
                              <span
                                className={`size-1.5 rounded-full ${status === "sent" ? "bg-emerald-500" : status === "failed" ? "bg-red-500" : "bg-amber-500"}`}
                              />
                              {channel}:{" "}
                              {status === "not_configured"
                                ? "not configured"
                                : status === "not_consented"
                                  ? "not consented"
                                  : status}
                            </span>
                          ))}
                          <span className="inline-flex items-center rounded-full bg-zinc-200/70 px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                            WhatsApp consent:{" "}
                            {request.whatsappConsent ? "Yes" : "No"}
                          </span>
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center px-6 py-14 text-center">
                <span className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-zinc-50 text-zinc-400">
                  <UsersRound aria-hidden="true" className="size-6" />
                </span>
                <h3 className="text-sm font-semibold text-zinc-700">
                  No catalogue requests yet
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-400">
                  Once a visitor submits the download form, their contact
                  details will appear here.
                </p>
              </div>
            )}
            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 px-6 py-4 sm:px-8">
              <p className="text-xs text-zinc-400">Page {page + 1}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page === 0 || loading || busy}
                  onClick={() => {
                    setLoading(true);
                    setPage(page - 1);
                  }}
                  className={button}
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={!data.hasMore || loading || busy}
                  onClick={() => {
                    setLoading(true);
                    setPage(page + 1);
                  }}
                  className={button}
                >
                  Next
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            </footer>
          </section>
        </>
      )}
    </div>
  );
}
