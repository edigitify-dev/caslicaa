"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Loader2, Pencil, Plus, Save, Trash2 } from "lucide-react";
import { ImageUploader } from "@/components/admin/image-uploader";
import type {
  ClientLogosRecord,
  ManagedClientLogo,
} from "@/lib/clients-shared";

const inputClass =
  "mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

export function ClientsManager() {
  const [record, setRecord] = useState<ClientLogosRecord | null>(null);
  const [editor, setEditor] = useState<ManagedClientLogo | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const lock = useRef(false);

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("/api/admin/clients", {
          cache: "no-store",
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.error || "Could not load client logos.");
        setRecord(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Could not load client logos.",
        );
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  async function persist(items: ManagedClientLogo[], message: string) {
    if (!record || lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/clients", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, revision: record.revision }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Could not save client logos.");
      setRecord(data);
      setEditor(null);
      setNotice(message);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not save client logos.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor || !record || uploading) return;
    if (!editor.name.trim() || !editor.image.trim()) {
      setError("Add a client name and upload its logo before saving.");
      return;
    }
    const exists = record.items.some((item) => item.id === editor.id);
    void persist(
      exists
        ? record.items.map((item) => (item.id === editor.id ? editor : item))
        : [...record.items, editor],
      exists ? "Client logo updated." : "Client logo added to the homepage.",
    );
  }

  function remove(client: ManagedClientLogo) {
    if (
      !record ||
      !window.confirm(`Remove ${client.name} from the homepage logo section?`)
    )
      return;
    void persist(
      record.items.filter((item) => item.id !== client.id),
      `${client.name} removed from the homepage.`,
    );
  }

  const editingExisting =
    !!editor && !!record?.items.some((item) => item.id === editor.id);

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <header className="flex flex-col justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Client logos
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
            Add, replace, or remove logos shown in the moving client-logo section
            on the homepage.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
          >
            Preview homepage <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            disabled={!record || busy || uploading || !!editor}
            onClick={() => {
              setError("");
              setNotice("");
              setEditor({
                id: crypto.randomUUID(),
                name: "",
                image: "",
                alt: "",
              });
            }}
            className="bg-primary hover:bg-primary-hover inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> Add client logo
          </button>
        </div>
      </header>

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          {notice}
        </p>
      )}

      {editor && (
        <form
          onSubmit={save}
          className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-zinc-900">
              {editingExisting ? "Edit client logo" : "Add a client logo"}
            </h2>
            <button
              type="button"
              disabled={busy || uploading}
              onClick={() => setEditor(null)}
              className="text-sm font-medium text-zinc-500 hover:text-zinc-900"
            >
              Cancel
            </button>
          </div>
          <fieldset disabled={busy} className="grid gap-6 lg:grid-cols-2">
            <ImageUploader
              label="Client logo image"
              value={editor.image}
              disabled={busy}
              onChange={(image) =>
                setEditor((current) => (current ? { ...current, image } : null))
              }
              onUploadingChange={setUploading}
            />
            <div className="space-y-4">
              <label className="block text-sm font-medium text-zinc-700">
                Client name
                <input
                  required
                  maxLength={150}
                  value={editor.name}
                  onChange={(event) =>
                    setEditor({ ...editor, name: event.target.value })
                  }
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-medium text-zinc-700">
                Logo description (optional)
                <input
                  maxLength={300}
                  value={editor.alt}
                  onChange={(event) =>
                    setEditor({ ...editor, alt: event.target.value })
                  }
                  className={inputClass}
                />
              </label>
            </div>
          </fieldset>
          <button
            type="submit"
            disabled={busy || uploading}
            className="bg-primary hover:bg-primary-hover mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {busy ? "Saving…" : editingExisting ? "Save logo" : "Add logo"}
          </button>
        </form>
      )}

      {loading ? (
        <p role="status" className="py-12 text-center text-zinc-500">
          Loading client logos…
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {record?.items.map((client) => (
            <article
              key={client.id}
              className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
            >
              <div className="relative flex h-20 w-32 shrink-0 items-center justify-center rounded-xl bg-zinc-50 p-3">
                <Image
                  src={client.image}
                  alt={client.alt}
                  fill
                  unoptimized
                  className="object-contain p-3"
                  sizes="128px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-zinc-900">
                  {client.name}
                </h3>
                <p className="mt-1 truncate text-xs text-zinc-500">
                  {client.image}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    disabled={busy || uploading || !!editor}
                    onClick={() => {
                      setError("");
                      setNotice("");
                      setEditor({ ...client });
                    }}
                    aria-label={`Edit ${client.name}`}
                    className="rounded-lg border border-zinc-200 p-2 text-zinc-600 hover:bg-zinc-50 disabled:opacity-50"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={busy || uploading || !!editor}
                    onClick={() => remove(client)}
                    aria-label={`Remove ${client.name}`}
                    className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </article>
          ))}
          {!record?.items.length && (
            <p className="col-span-full rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-500">
              No client logos yet. Add a logo to show clients on the homepage.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
