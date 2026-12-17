"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  FileText,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { ImageUploader } from "./image-uploader";
import { PdfUploader } from "./pdf-uploader";
import {
  parseCertificationsRecord,
  type Certificate,
  type CertificationsRecord,
} from "@/lib/certifications-shared";

const inputClass =
  "mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
const actionClass =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-600 hover:bg-zinc-50 disabled:opacity-40";

export function CertificationsManager() {
  const [record, setRecord] = useState<CertificationsRecord | null>(null);
  const [editor, setEditor] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [pdfUploading, setPdfUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const lock = useRef(false);
  const editorRef = useRef<HTMLFormElement>(null);
  const uploading = imageUploading || pdfUploading;
  const editorId = editor?.id;

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/admin/certifications", {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.error || "Could not load certificates.");
        setRecord(parseCertificationsRecord(data));
      } catch (error) {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error
              ? error.message
              : "Could not load certificates.",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (editorId) {
      editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      editorRef.current
        ?.querySelector<HTMLInputElement>("input[name=title]")
        ?.focus({ preventScroll: true });
    }
  }, [editorId]);

  async function persist(items: Certificate[], message: string) {
    if (!record || lock.current || uploading) return;
    setError("");
    setNotice("");
    let payload: CertificationsRecord;
    try {
      payload = parseCertificationsRecord({ items, revision: record.revision });
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Check certificate details.",
      );
      return;
    }
    lock.current = true;
    setBusy(true);
    try {
      const response = await fetch("/api/admin/certifications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Could not save certificates.");
      setRecord(parseCertificationsRecord(data));
      setEditor(null);
      setNotice(message);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not save certificates.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || !record) return;
    const exists = record.items.some((item) => item.id === editor.id);
    void persist(
      exists
        ? record.items.map((item) => (item.id === editor.id ? editor : item))
        : [...record.items, editor],
      editor.published
        ? "Certificate saved and published."
        : "Certificate saved as a draft.",
    );
  }

  function move(index: number, offset: number) {
    if (!record) return;
    const items = [...record.items];
    [items[index], items[index + offset]] = [
      items[index + offset],
      items[index],
    ];
    void persist(items, "Certificate order updated.");
  }

  function remove(item: Certificate) {
    if (
      !record ||
      !window.confirm(`Remove “${item.title}” from the certificate collection?`)
    )
      return;
    void persist(
      record.items.filter((entry) => entry.id !== item.id),
      "Certificate removed.",
    );
  }

  const editing = !!record?.items.some((item) => item.id === editor?.id);
  const disabled = busy || uploading;
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col justify-between gap-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
        <div>
          <div className="text-primary mb-3 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase">
            <Award className="size-4" /> Credentials library
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Certifications
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
            Manage the certificates displayed on your certifications page. Add
            documents, update details, and choose what to publish.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link
            href="/certifications"
            target="_blank"
            rel="noreferrer"
            className={actionClass}
          >
            View page <ArrowUpRight className="size-4" />
          </Link>
          <button
            type="button"
            disabled={!record || disabled || !!editor}
            onClick={() => {
              setError("");
              setNotice("");
              setEditor({
                id: crypto.randomUUID(),
                title: "",
                issuer: "",
                number: "",
                description: "",
                image: "",
                document: "",
                issuedOn: "",
                expiresOn: "",
                published: true,
              });
            }}
            className="bg-primary hover:bg-primary-hover inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white disabled:opacity-40"
          >
            <Plus className="size-4" /> Add certificate
          </button>
        </div>
      </header>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      {notice && (
        <p
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
        >
          {notice}
        </p>
      )}

      {editor && (
        <form
          ref={editorRef}
          onSubmit={save}
          className="border-primary/20 scroll-mt-6 rounded-3xl border bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">
              {editing ? "Edit certificate" : "New certificate"}
            </h2>
            <button
              type="button"
              className={actionClass}
              disabled={disabled}
              onClick={() => setEditor(null)}
              aria-label="Close certificate editor"
            >
              <X className="size-4" />
            </button>
          </div>
          <fieldset
            disabled={disabled}
            className="space-y-6 disabled:opacity-70"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium sm:col-span-2">
                Certificate title <span className="text-red-500">*</span>
                <input
                  name="title"
                  required
                  maxLength={180}
                  value={editor.title}
                  onChange={(e) =>
                    setEditor({ ...editor, title: e.target.value })
                  }
                  placeholder="e.g. Quality management certification"
                  className={inputClass}
                />
              </label>
              <label className="text-sm font-medium">
                Issuing organization
                <input
                  maxLength={180}
                  value={editor.issuer}
                  onChange={(e) =>
                    setEditor({ ...editor, issuer: e.target.value })
                  }
                  className={inputClass}
                />
              </label>
              <label className="text-sm font-medium">
                Certificate number
                <input
                  maxLength={120}
                  value={editor.number}
                  onChange={(e) =>
                    setEditor({ ...editor, number: e.target.value })
                  }
                  className={inputClass}
                />
              </label>
              <label className="text-sm font-medium">
                Issue date
                <input
                  type="date"
                  value={editor.issuedOn}
                  onChange={(e) =>
                    setEditor({ ...editor, issuedOn: e.target.value })
                  }
                  className={inputClass}
                />
              </label>
              <label className="text-sm font-medium">
                Expiry date
                <input
                  type="date"
                  min={editor.issuedOn || undefined}
                  value={editor.expiresOn}
                  onChange={(e) =>
                    setEditor({ ...editor, expiresOn: e.target.value })
                  }
                  className={inputClass}
                />
                <span className="mt-1 block text-xs text-zinc-400">
                  Leave blank if there is no expiry date.
                </span>
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Description
                <textarea
                  maxLength={1500}
                  rows={3}
                  value={editor.description}
                  onChange={(e) =>
                    setEditor({ ...editor, description: e.target.value })
                  }
                  className={inputClass}
                />
              </label>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <ImageUploader
                label="Certificate image"
                value={editor.image}
                onChange={(image) => setEditor({ ...editor, image })}
                onUploadingChange={setImageUploading}
                disabled={disabled}
              />
              <div className="space-y-4">
                <PdfUploader
                  label="Certificate PDF"
                  description="Attach the original certificate document"
                  value={editor.document}
                  onChange={(document) => setEditor({ ...editor, document })}
                  onUploadingChange={setPdfUploading}
                  disabled={disabled}
                />
                <p className="text-xs leading-6 text-zinc-500">
                  Add an image, a PDF, or both. The image appears in the
                  gallery; visitors can download the PDF.
                </p>
              </div>
            </div>
            <label className="flex items-start gap-3 rounded-2xl bg-zinc-50 p-4 text-sm">
              <input
                type="checkbox"
                checked={editor.published}
                onChange={(e) =>
                  setEditor({ ...editor, published: e.target.checked })
                }
                className="accent-primary mt-1 size-4"
              />
              <span>
                <span className="block font-semibold">
                  Publish on the website
                </span>
                <span className="mt-1 block text-zinc-500">
                  Uncheck to keep this certificate as a draft.
                </span>
              </span>
            </label>
          </fieldset>
          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-100 pt-6">
            <button
              type="button"
              disabled={disabled}
              onClick={() => setEditor(null)}
              className={actionClass}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={disabled}
              className="bg-primary inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {disabled ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              {uploading ? "Uploading…" : busy ? "Saving…" : "Save certificate"}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div
          role="status"
          className="flex items-center gap-3 p-8 text-zinc-500"
        >
          <Loader2 className="size-5 animate-spin" /> Loading certificates…
        </div>
      ) : (
        record && (
          <section className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-100 px-6 py-5">
              <h2 className="font-semibold">Certificate collection</h2>
              <span className="text-sm text-zinc-500">
                {record.items.length} total ·{" "}
                {record.items.filter((item) => item.published).length} published
              </span>
            </div>
            {record.items.length ? (
              <ul className="divide-y divide-zinc-100">
                {record.items.map((item, index) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center"
                  >
                    <span className="bg-primary/5 text-primary flex size-12 shrink-0 items-center justify-center rounded-2xl">
                      <FileText className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold break-words">
                          {item.title}
                        </h3>
                        <span
                          className={`rounded-full px-2 py-1 text-[10px] font-semibold ${item.published ? "bg-green-50 text-green-800" : "bg-zinc-100 text-zinc-500"}`}
                        >
                          {item.published ? "Published" : "Draft"}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-zinc-500">
                        {item.issuer || "Issuing organization not specified"}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={disabled || !!editor || index === 0}
                        onClick={() => move(index, -1)}
                        aria-label={`Move ${item.title} up`}
                        className={actionClass}
                      >
                        <ArrowUp className="size-4" />
                      </button>
                      <button
                        type="button"
                        disabled={
                          disabled ||
                          !!editor ||
                          index === record.items.length - 1
                        }
                        onClick={() => move(index, 1)}
                        aria-label={`Move ${item.title} down`}
                        className={actionClass}
                      >
                        <ArrowDown className="size-4" />
                      </button>
                      <button
                        type="button"
                        disabled={disabled || !!editor}
                        onClick={() => {
                          setEditor({ ...item });
                          setError("");
                          setNotice("");
                        }}
                        aria-label={`Edit ${item.title}`}
                        className={actionClass}
                      >
                        <Pencil className="size-4" /> Edit
                      </button>
                      <button
                        type="button"
                        disabled={disabled || !!editor}
                        onClick={() => remove(item)}
                        aria-label={`Remove ${item.title}`}
                        className={`${actionClass} hover:text-red-600`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-6 py-16 text-center">
                <Award className="text-primary/40 mx-auto size-10" />
                <h3 className="mt-4 font-semibold">
                  Your certificate collection starts here
                </h3>
                <p className="mt-2 text-sm text-zinc-500">
                  Add your first certificate to display it on the website.
                </p>
              </div>
            )}
          </section>
        )
      )}
    </div>
  );
}
