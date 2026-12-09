"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { FileText, Loader2, Plus, Trash2, Upload } from "lucide-react";

type ProductCatalogue = {
  id: string;
  label: string;
  specifications: string;
  filename: string;
};

export function ProductCatalogueUpload({
  productId,
  disabled,
  onUploadingChange,
}: {
  productId?: string;
  disabled: boolean;
  onUploadingChange: (active: boolean) => void;
}) {
  const [catalogues, setCatalogues] = useState<ProductCatalogue[]>([]);
  const [loading, setLoading] = useState(!!productId);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [refresh, setRefresh] = useState(0);
  const lock = useRef(false);

  useEffect(() => {
    // The parent keys this component by product ID, so initial state resets on navigation.
    if (!productId) return;
    const controller = new AbortController();
    void fetch(
      `/api/admin/catalogues?productId=${encodeURIComponent(productId)}`,
      { cache: "no-store", signal: controller.signal },
    )
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok)
          throw new Error(result.error || "Could not load the catalogues.");
        if (!controller.signal.aborted) {
          setCatalogues(result.catalogues ?? []);
          setError("");
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error
              ? error.message
              : "Could not load the catalogues.",
          );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [productId, refresh]);

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!productId || disabled || lock.current) return;
    const form = event.currentTarget;
    const file = (new FormData(form).get("file") as File | null) ?? null;
    if (
      !file ||
      file.type !== "application/pdf" ||
      file.size < 5 ||
      file.size > 10 * 1024 * 1024
    ) {
      setError("Choose a PDF file up to 10 MB.");
      return;
    }

    lock.current = true;
    setBusy(true);
    onUploadingChange(true);
    setError("");
    setNotice("");
    try {
      const body = new FormData(form);
      body.set("productId", productId);
      const response = await fetch("/api/admin/catalogues", {
        method: "POST",
        body,
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Could not save the catalogue.");
      setCatalogues((current) => [
        {
          id: result.id,
          label: result.label,
          specifications: result.specifications,
          filename: result.filename,
        },
        ...current,
      ]);
      form.reset();
      setNotice("Catalogue added. Visitors can select it on the product page.");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not save the catalogue.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
      onUploadingChange(false);
    }
  }

  async function remove(catalogue: ProductCatalogue) {
    if (
      !productId ||
      disabled ||
      lock.current ||
      !window.confirm(`Remove “${catalogue.label}” from this product?`)
    )
      return;
    lock.current = true;
    setBusy(true);
    onUploadingChange(true);
    setError("");
    setNotice("");
    try {
      const query = new URLSearchParams({
        productId,
        catalogueId: catalogue.id,
      });
      const response = await fetch(`/api/admin/catalogues?${query}`, {
        method: "DELETE",
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Could not remove the catalogue.");
      setCatalogues((current) =>
        current.filter((item) => item.id !== catalogue.id),
      );
      setNotice("Catalogue removed.");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not remove the catalogue.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
      onUploadingChange(false);
    }
  }

  return (
    <section
      id="catalogue-upload"
      aria-labelledby="catalogue-upload-heading"
      className="space-y-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h2
          id="catalogue-upload-heading"
          className="text-lg font-semibold text-zinc-900"
        >
          Product catalogues
        </h2>
        <p className="mt-1 text-sm leading-6 text-zinc-500">
          Add a separate PDF for each model, capacity, or specification.
        </p>
      </div>

      {!productId ? (
        <p className="text-sm text-zinc-500">
          Save this product first, then open it to add its catalogues.
        </p>
      ) : (
        <>
          {loading && (
            <p role="status" className="text-sm text-zinc-500">
              Loading catalogues…
            </p>
          )}
          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}{" "}
              <button
                type="button"
                disabled={busy || disabled}
                onClick={() => {
                  setLoading(true);
                  setRefresh((value) => value + 1);
                }}
                className="underline"
              >
                Reload catalogues
              </button>
            </p>
          )}
          {notice && (
            <p role="status" className="text-sm text-emerald-700">
              {notice}
            </p>
          )}

          {catalogues.length > 0 && (
            <ul className="divide-y divide-zinc-100 overflow-hidden rounded-2xl border border-zinc-200">
              {catalogues.map((catalogue) => (
                <li
                  key={catalogue.id}
                  className="flex items-start gap-3 p-4 sm:items-center"
                >
                  <span className="bg-primary/5 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                    <FileText aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-zinc-800">
                      {catalogue.label}
                    </span>
                    {catalogue.specifications && (
                      <span className="mt-0.5 block text-xs text-zinc-500">
                        {catalogue.specifications}
                      </span>
                    )}
                    <span className="mt-1 block truncate text-xs text-zinc-400">
                      {catalogue.filename}
                    </span>
                  </span>
                  <button
                    type="button"
                    disabled={busy || disabled}
                    onClick={() => void remove(catalogue)}
                    aria-label={`Remove ${catalogue.label}`}
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                  >
                    {busy ? (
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

          {!loading && catalogues.length === 0 && (
            <p className="rounded-xl bg-zinc-50 px-4 py-3 text-sm text-zinc-500">
              No catalogues added yet.
            </p>
          )}

          <form
            onSubmit={upload}
            aria-label="Add product catalogue"
            className="space-y-3 rounded-2xl bg-zinc-50 p-4"
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-zinc-800">
              <Plus aria-hidden="true" className="size-4 text-primary" />
              Add catalogue option
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-zinc-700">
                Catalogue name
                <input
                  name="label"
                  required
                  maxLength={150}
                  placeholder="e.g. 50 Hz model"
                  disabled={disabled || busy || loading}
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary"
                />
              </label>
              <label className="block text-sm font-medium text-zinc-700">
                Specifications
                <input
                  name="specifications"
                  maxLength={300}
                  placeholder="e.g. 400 V · 3 phase · 60 kg/h"
                  disabled={disabled || busy || loading}
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary"
                />
              </label>
            </div>
            <label className="block text-sm font-medium text-zinc-700">
              PDF file <span className="font-normal text-zinc-400">(up to 10 MB)</span>
              <input
                name="file"
                type="file"
                accept="application/pdf,.pdf"
                required
                disabled={disabled || busy || loading}
                className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white p-2.5 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-100 file:px-3 file:py-1.5 file:text-xs file:font-medium"
              />
            </label>
            <button
              type="submit"
              disabled={disabled || busy || loading}
              className="bg-primary hover:bg-primary-hover inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? (
                <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              ) : (
                <Upload aria-hidden="true" className="size-4" />
              )}
              {busy ? "Saving catalogue…" : "Add catalogue"}
            </button>
          </form>
        </>
      )}
    </section>
  );
}
