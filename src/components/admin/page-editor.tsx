"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Eye,
  FileText,
  ImageIcon,
  Link2,
  Loader2,
  Monitor,
  PanelRightClose,
  RotateCcw,
  Save,
  Search,
  Send,
  Smartphone,
  X,
} from "lucide-react";
import { ImageUploader } from "@/components/admin/image-uploader";
import { VisualPageEditor } from "@/components/admin/visual-page-editor";
import {
  reconcilePageChanges,
  type PageContentConflict,
} from "@/lib/cms-conflicts";
import {
  type ContentKind,
  type ContentValues,
  type PageRecord,
  type WebsitePage,
} from "@/lib/cms-shared";

const sameValues = (a: ContentValues, b: ContentValues) =>
  Object.keys(a).length === Object.keys(b).length &&
  Object.entries(a).every(([key, value]) => b[key] === value);
const inputClass =
  "w-full rounded-xl border border-zinc-200 bg-zinc-50/40 px-4 py-3 text-sm leading-6 text-zinc-800 outline-none transition placeholder:text-zinc-300 focus:border-primary/60 focus:bg-white focus:ring-4 focus:ring-primary/5 disabled:opacity-50";
const dateLabel = (date: string | null) =>
  date
    ? new Date(date).toLocaleString("en", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "Not yet published from the studio";

export function PageEditor({
  page,
  initialRecord,
  storageError,
}: {
  page: WebsitePage;
  initialRecord: PageRecord;
  storageError: string;
}) {
  const [record, setRecord] = useState(initialRecord);
  const [values, setValues] = useState<ContentValues>(initialRecord.draft);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<ContentKind>("text");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [preview, setPreview] = useState(false);
  const [mode, setMode] = useState<"visual" | "fields">("visual");
  const [device, setDevice] = useState("desktop");
  const [busy, setBusy] = useState<"draft" | "publish" | "recover" | null>(
    null,
  );
  const [stale, setStale] = useState(false);
  const [conflicts, setConflicts] = useState<PageContentConflict[]>([]);
  const saving = useRef(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [restore, setRestore] = useState(false);
  const iframe = useRef<HTMLIFrameElement>(null);
  const dirty = !sameValues(values, record.draft);
  const unpublished = !sameValues(values, record.published);
  const previewPath = page.path === "*" ? "/" : page.path;
  const canEdit = !storageError && !busy && !stale && !conflicts.length;
  const matchingFields = page.fields.filter(
    (field) =>
      field.kind === kind &&
      `${field.label} ${field.group} ${values[field.key] ?? field.defaultValue}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const groups = [...new Set(matchingFields.map((field) => field.group))];
  const activeGroup = groups.includes(selectedGroup)
    ? selectedGroup
    : groups[0];
  const visibleFields = matchingFields.filter(
    (field) => field.group === activeGroup,
  );
  const changedCount = page.fields.filter(
    (field) =>
      (values[field.key] ?? field.defaultValue) !==
      (record.published[field.key] ?? field.defaultValue),
  ).length;

  const sendPreview = useCallback(() => {
    const resolved = Object.fromEntries(
      page.fields.map((field) => [
        field.key,
        values[field.key] ?? field.defaultValue,
      ]),
    );
    iframe.current?.contentWindow?.postMessage(
      {
        type: "casilica:preview",
        path: previewPath,
        values: resolved,
        shared: page.path === "*",
      },
      window.location.origin,
    );
  }, [page.fields, page.path, previewPath, values]);
  useEffect(() => {
    sendPreview();
    const ready = (event: MessageEvent) => {
      if (
        event.origin === window.location.origin &&
        event.source === iframe.current?.contentWindow &&
        event.data?.type === "casilica:preview-ready"
      )
        sendPreview();
    };
    window.addEventListener("message", ready);
    return () => window.removeEventListener("message", ready);
  }, [sendPreview, preview]);

  const save = useCallback(
    async (action: "draft" | "publish") => {
      if (saving.current || storageError || stale || conflicts.length) return;
      saving.current = true;
      setBusy(action);
      setError("");
      setNotice("");
      try {
        const response = await fetch(`/api/admin/pages/${page.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action,
            // Older drafts can retain fields now managed by the product editor.
            values: Object.fromEntries(
              page.fields
                .filter((field) => Object.hasOwn(values, field.key))
                .map((field) => [field.key, values[field.key]]),
            ),
            revision: record.revision,
          }),
        });
        const data = await response.json();
        if (response.status === 409) {
          setStale(true);
          setError(
            "A newer version was saved while this editor was open. This save was not applied. Your changes are still here; review the latest version before saving again.",
          );
          return;
        }
        if (!response.ok)
          throw new Error(
            data.error ?? "Could not save changes. Please try again.",
          );
        setRecord(data);
        setValues(data.draft);
        setNotice(
          action === "publish"
            ? "Published. Your changes are now live on the website."
            : "Draft saved. Your changes are ready for your next visit.",
        );
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Could not save changes.",
        );
      } finally {
        saving.current = false;
        setBusy(null);
      }
    },
    [
      conflicts.length,
      page.fields,
      page.id,
      record.revision,
      stale,
      storageError,
      values,
    ],
  );

  async function reviewLatest() {
    if (saving.current) return;
    saving.current = true;
    setBusy("recover");
    setError("");
    try {
      const response = await fetch(`/api/admin/pages/${page.id}`, {
        cache: "no-store",
      });
      const latest = await response.json();
      if (!response.ok)
        throw new Error(latest.error ?? "Could not load the latest version.");
      const merged = reconcilePageChanges(page, record, values, latest);
      setRecord(latest);
      setValues(merged.values);
      setConflicts(merged.conflicts);
      setStale(false);
      setNotice(
        merged.conflicts.length
          ? "Your changes were preserved for review. Choose which version to keep for each field below. Nothing has been saved or published."
          : "Latest version loaded and your changes kept. Review the preview, then save or publish when ready.",
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load the latest version.",
      );
    } finally {
      saving.current = false;
      setBusy(null);
    }
  }

  function downloadChanges() {
    const backup = new Blob(
      [
        JSON.stringify(
          { pageId: page.id, revision: record.revision, values, conflicts },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(backup);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${page.id}-changes.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function resolveConflict(conflict: PageContentConflict, value: string) {
    const field = page.fields.find((field) => field.key === conflict.key)!;
    change(conflict.key, value, field.defaultValue);
    setConflicts((current) =>
      current.filter((item) => item.key !== conflict.key),
    );
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key === "s") {
        event.preventDefault();
        void save("draft");
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [save]);
  useEffect(() => {
    if (!dirty && !stale && !conflicts.length) return;
    const beforeUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    const beforeNavigation = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a");
      if (
        !anchor ||
        anchor.target === "_blank" ||
        anchor.getAttribute("href")?.startsWith("#")
      )
        return;
      if (
        !window.confirm(
          "You have unsaved changes. Leave this page and discard them?",
        )
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", beforeNavigation, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", beforeNavigation, true);
    };
  }, [dirty, stale, conflicts.length]);

  function change(key: string, value: string, defaultValue: string) {
    setValues((previous) => {
      const next = { ...previous };
      if (value === defaultValue) delete next[key];
      else next[key] = value;
      return next;
    });
    setNotice("");
  }

  return (
    <div className="mx-auto max-w-[1800px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/pages"
          className="hover:text-primary flex items-center gap-2 text-xs font-medium text-zinc-500 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All website pages
        </Link>
        <span className="text-[10px] text-zinc-400">
          CONTENT STUDIO <span className="mx-2">/</span>{" "}
          {page.category.toUpperCase()}
        </span>
      </div>
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            {page.title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
            <span className="font-mono">
              {page.path === "*" ? "Shared across your website" : page.path}
            </span>
            <span className="h-1 w-1 rounded-full bg-zinc-300" />
            <span>{page.fields.length} editable fields</span>
          </div>
        </div>
        <Link
          href={previewPath}
          target="_blank"
          className="text-primary flex items-center gap-1.5 self-start text-xs font-semibold"
        >
          View live page <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </header>

      <div className="sticky top-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white/95 p-3 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-xl">
        <div
          role="status"
          className="flex items-center gap-2 px-2 text-[11px] text-zinc-500"
        >
          {busy ? (
            <Loader2 className="text-primary h-3.5 w-3.5 animate-spin" />
          ) : (
            <span
              className={`h-2 w-2 rounded-full ${dirty ? "bg-amber-400" : "bg-emerald-500"}`}
            />
          )}
          {busy
            ? busy === "recover"
              ? "Loading latest version…"
              : "Saving your changes…"
            : stale || conflicts.length
              ? "Changes need review"
              : dirty
                ? "Unsaved changes"
                : unpublished
                  ? "Draft saved"
                  : "All changes saved"}
          {!dirty && record.updatedAt && (
            <span className="hidden text-zinc-300 xl:inline">
              · {dateLabel(record.updatedAt)}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreview(!preview)}
            aria-pressed={preview}
            className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold ${preview ? "bg-primary/10 text-primary" : "text-zinc-600 hover:bg-zinc-50"}`}
          >
            <Eye className="h-4 w-4" />
            Preview
          </button>
          <button
            disabled={!canEdit || !dirty}
            onClick={() => void save("draft")}
            className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Save className="h-3.5 w-3.5" />
            Save draft
          </button>
          <button
            disabled={!canEdit || (!unpublished && !dirty)}
            onClick={() => void save("publish")}
            className="hover:bg-primary flex items-center gap-2 rounded-xl bg-[#153e35] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40"
          >
            {busy === "publish" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Send className="h-3.5 w-3.5" />
            )}
            Publish changes
          </button>
        </div>
      </div>

      {storageError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-800"
        >
          <span>{storageError}</span>
          <button
            onClick={() => window.location.reload()}
            className="shrink-0 font-bold underline"
          >
            Reload
          </button>
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-xs leading-6 text-red-700"
        >
          <span>{error}</span>
          <button aria-label="Dismiss error" onClick={() => setError("")}>
            <X className="mt-1 h-4 w-4" />
          </button>
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-800"
        >
          <CheckCircle2 className="h-4 w-4" />
          {notice}
        </div>
      )}

      {(stale || conflicts.length > 0) && (
        <section
          className="space-y-4 rounded-xl border border-amber-200 bg-amber-50 p-5"
          aria-label="Review conflicting changes"
        >
          <h2 className="text-sm font-bold text-amber-950">
            Keep your changes and review the latest version
          </h2>
          <p className="text-xs leading-6 text-amber-900">
            Your changes are still in this editor. Download a backup before
            closing this tab. Reviewing the latest version does not save or
            publish anything.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={downloadChanges}
              disabled={!!busy}
              className="rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-semibold disabled:opacity-40"
            >
              Download my changes
            </button>
            {stale && (
              <button
                type="button"
                onClick={() => void reviewLatest()}
                disabled={!!busy}
                className="rounded-lg bg-[#153e35] px-3 py-2 text-xs font-semibold text-white disabled:opacity-40"
              >
                {busy === "recover"
                  ? "Loading latest version…"
                  : "Review latest version"}
              </button>
            )}
          </div>
          {conflicts.map((conflict) => {
            const field = page.fields.find(
              (field) => field.key === conflict.key,
            )!;
            return (
              <div
                key={conflict.key}
                className="rounded-lg border border-amber-200 bg-white p-4"
              >
                <h3 className="text-xs font-bold text-zinc-900">
                  {field.group} · {field.label}
                </h3>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "Your version", value: conflict.yours },
                    { label: "Latest saved version", value: conflict.latest },
                  ].map((option) => (
                    <div key={option.label} className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-600">
                        {option.label}
                      </p>
                      <p className="mt-2 text-xs leading-6 break-words whitespace-pre-wrap text-zinc-800">
                        {option.value || "(empty text)"}
                      </p>
                      <button
                        type="button"
                        onClick={() => resolveConflict(conflict, option.value)}
                        className="mt-3 rounded-lg border border-zinc-300 px-3 py-2 text-xs font-semibold"
                      >
                        Use {option.label.toLowerCase()}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1">
          {(
            [
              { id: "visual", label: "Visual editor" },
              { id: "fields", label: "Content fields" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              onClick={() => setMode(item.id)}
              aria-pressed={mode === item.id}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${mode === item.id ? "bg-[#153e35] text-white" : "text-zinc-500 hover:bg-zinc-50"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="hidden text-[11px] text-zinc-400 sm:block">
          {mode === "visual"
            ? "Click the page to start editing"
            : "Edit content organized by section"}
        </p>
      </div>
      {mode === "visual" ? (
        <VisualPageEditor
          page={page}
          values={values}
          onChange={change}
          disabled={!canEdit}
          onSave={(action) => void save(action)}
          busy={!!busy}
          previewOnly={preview}
        />
      ) : (
        <div
          className={`grid items-start gap-5 ${preview ? "2xl:grid-cols-[minmax(0,1fr)_440px]" : ""}`}
        >
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-100 px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex gap-1 rounded-xl bg-zinc-100/80 p-1">
                {(
                  [
                    { id: "text", label: "Content", icon: FileText },
                    { id: "image", label: "Images", icon: ImageIcon },
                    { id: "link", label: "Links", icon: Link2 },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setKind(tab.id)}
                    aria-pressed={kind === tab.id}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition ${kind === tab.id ? "text-primary bg-white shadow-sm" : "text-zinc-500 hover:text-zinc-900"}`}
                  >
                    <tab.icon className="h-3.5 w-3.5" />
                    {tab.label}
                    <span
                      className={`hidden text-[9px] sm:inline ${kind === tab.id ? "text-primary/60" : "text-zinc-400"}`}
                    >
                      {
                        page.fields.filter((field) => field.kind === tab.id)
                          .length
                      }
                    </span>
                  </button>
                ))}
              </div>
              <div className="relative sm:w-48">
                <Search className="absolute top-2.5 left-3 h-3.5 w-3.5 text-zinc-400" />
                <input
                  aria-label="Search page fields"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search content…"
                  className="focus:border-primary w-full rounded-lg border border-zinc-200 py-2 pr-3 pl-9 text-xs outline-none"
                />
              </div>
            </div>
            <div className="grid min-h-[520px] lg:grid-cols-[180px_minmax(0,1fr)]">
              <nav
                aria-label="Page sections"
                className="flex gap-1 overflow-x-auto border-b border-zinc-100 bg-zinc-50/60 p-3 lg:flex-col lg:overflow-x-visible lg:border-r lg:border-b-0"
              >
                <div className="hidden px-3 pt-3 pb-4 text-[9px] font-bold tracking-[0.2em] text-zinc-400 uppercase lg:block">
                  Page sections
                </div>
                {groups.map((group, index) => (
                  <button
                    key={group}
                    onClick={() => setSelectedGroup(group)}
                    aria-current={activeGroup === group ? "true" : undefined}
                    className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-3 text-left text-[11px] font-semibold transition ${activeGroup === group ? "text-primary bg-white shadow-sm ring-1 ring-zinc-200" : "text-zinc-500 hover:bg-white/80"}`}
                  >
                    <span
                      className={`font-mono text-[9px] ${activeGroup === group ? "text-primary/50" : "text-zinc-300"}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{group}</span>
                    <ChevronRight className="hidden h-3 w-3 shrink-0 lg:block" />
                  </button>
                ))}
              </nav>
              <div className="min-w-0 p-5 sm:p-7">
                {visibleFields.length ? (
                  <>
                    <div className="mb-7 flex items-start justify-between gap-3 border-b border-zinc-100 pb-5">
                      <div>
                        <h2 className="text-lg font-bold tracking-tight text-zinc-900">
                          {activeGroup}
                        </h2>
                        <p className="mt-1.5 text-xs leading-5 text-zinc-400">
                          {kind === "image"
                            ? "Upload a new image or paste an image URL."
                            : kind === "link"
                              ? "Choose where your visitors go next."
                              : "Make the words sound like you. Your layout stays beautifully in place."}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-1 text-[9px] font-semibold text-zinc-500">
                        {visibleFields.length} fields
                      </span>
                    </div>
                    <fieldset disabled={!canEdit} className="space-y-6">
                      {visibleFields.map((field, index) => {
                        const value = values[field.key] ?? field.defaultValue;
                        const customized = value !== field.defaultValue;
                        const id = `field-${field.key}`;
                        return (
                          <div
                            key={field.key}
                            className={
                              kind === "image"
                                ? "rounded-2xl border border-zinc-100 bg-zinc-50/40 p-4"
                                : ""
                            }
                          >
                            <div className="mb-2 flex items-center justify-between gap-3">
                              <label
                                htmlFor={kind === "image" ? undefined : id}
                                className="flex items-center gap-2 text-[11px] font-semibold text-zinc-600"
                              >
                                <span className="font-mono text-[9px] text-zinc-300">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                {field.label}
                                {customized && (
                                  <span className="bg-primary h-1 w-1 rounded-full" />
                                )}
                              </label>
                              {customized && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    change(
                                      field.key,
                                      field.defaultValue,
                                      field.defaultValue,
                                    )
                                  }
                                  className="hover:text-primary flex items-center gap-1 text-[9px] text-zinc-400 transition"
                                  title="Restore the original content"
                                >
                                  <RotateCcw className="h-2.5 w-2.5" />
                                  Reset
                                </button>
                              )}
                            </div>
                            {kind === "image" ? (
                              <ImageUploader
                                label="Page image"
                                value={value}
                                onChange={(url) =>
                                  change(
                                    field.key,
                                    url || field.defaultValue,
                                    field.defaultValue,
                                  )
                                }
                              />
                            ) : kind === "link" ? (
                              <input
                                id={id}
                                value={value}
                                maxLength={20000}
                                onChange={(event) =>
                                  change(
                                    field.key,
                                    event.target.value,
                                    field.defaultValue,
                                  )
                                }
                                className={`${inputClass} font-mono text-xs`}
                                spellCheck={false}
                              />
                            ) : value.length > 100 ||
                              field.defaultValue.length > 100 ||
                              value.includes("\n") ? (
                              <textarea
                                id={id}
                                value={value}
                                maxLength={20000}
                                rows={Math.min(
                                  8,
                                  Math.max(3, Math.ceil(value.length / 85)),
                                )}
                                onChange={(event) =>
                                  change(
                                    field.key,
                                    event.target.value,
                                    field.defaultValue,
                                  )
                                }
                                className={`${inputClass} resize-y`}
                              />
                            ) : (
                              <input
                                id={id}
                                value={value}
                                maxLength={20000}
                                onChange={(event) =>
                                  change(
                                    field.key,
                                    event.target.value,
                                    field.defaultValue,
                                  )
                                }
                                className={inputClass}
                              />
                            )}
                            {kind === "text" && (
                              <div className="mt-1.5 flex items-center justify-between gap-3 text-[9px] text-zinc-400">
                                <span
                                  className="truncate"
                                  title={field.defaultValue}
                                >
                                  {customized
                                    ? `Original: ${field.defaultValue}`
                                    : "Original website content"}
                                </span>
                                <span className="shrink-0 tabular-nums">
                                  {value.length} characters
                                </span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </fieldset>
                  </>
                ) : (
                  <div className="flex min-h-80 flex-col items-center justify-center text-center">
                    <Search className="h-7 w-7 text-zinc-200" />
                    <h2 className="mt-4 text-sm font-semibold text-zinc-700">
                      {query
                        ? "No matching fields"
                        : `No ${kind === "text" ? "content" : kind === "image" ? "images" : "links"} in this page`}
                    </h2>
                    <p className="mt-2 text-xs text-zinc-400">
                      {query
                        ? "Try a different search or another tab."
                        : "Choose another content tab to keep editing."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
          {preview && (
            <aside className="sticky top-24 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-100 p-4">
                <span className="flex items-center gap-2 text-xs font-bold text-zinc-700">
                  <span className="bg-primary h-1.5 w-1.5 rounded-full" />
                  Draft preview
                </span>
                <div className="flex gap-1">
                  {[
                    { id: "desktop", icon: Monitor },
                    { id: "mobile", icon: Smartphone },
                  ].map((item) => (
                    <button
                      key={item.id}
                      aria-label={`${item.id} preview`}
                      aria-pressed={device === item.id}
                      onClick={() => setDevice(item.id)}
                      className={`rounded-md p-1.5 ${device === item.id ? "text-primary bg-zinc-100" : "text-zinc-400"}`}
                    >
                      <item.icon className="h-3.5 w-3.5" />
                    </button>
                  ))}
                  <button
                    aria-label="Close preview"
                    onClick={() => setPreview(false)}
                    className="p-1.5 text-zinc-400"
                  >
                    <PanelRightClose className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="overflow-auto bg-zinc-100 p-3">
                <div
                  className="mx-auto overflow-hidden rounded-lg bg-white shadow-sm"
                  style={{
                    width: device === "mobile" ? 320 : "100%",
                    maxWidth: "100%",
                  }}
                >
                  <iframe
                    ref={iframe}
                    src={`${previewPath}?cms-preview=1`}
                    onLoad={sendPreview}
                    title={`${page.title} draft preview`}
                    className="h-[680px] w-full border-0"
                  />
                </div>
              </div>
              <p className="px-4 py-3 text-[10px] leading-5 text-zinc-400">
                Preview includes your unsaved changes. Visitors see published
                content.
              </p>
            </aside>
          )}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-zinc-200 bg-white/80 p-5">
          <h2 className="flex items-center gap-2 text-xs font-bold text-zinc-700">
            <Check className="text-primary h-3.5 w-3.5" />
            Publishing details
          </h2>
          <div className="mt-4 flex flex-wrap justify-between gap-4 text-[11px]">
            <span className="text-zinc-400">
              Last published{" "}
              <span className="mt-1 block text-zinc-700">
                {dateLabel(record.publishedAt)}
              </span>
            </span>
            <span className="text-right text-zinc-400">
              Pending changes{" "}
              <span className="mt-1 block font-semibold text-zinc-700">
                {changedCount} fields
              </span>
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 border-t border-zinc-100 pt-4">
            <button
              disabled={!dirty || !canEdit}
              onClick={() => {
                setValues(record.draft);
                setNotice("");
              }}
              className="hover:text-primary flex items-center gap-1.5 text-[10px] font-semibold text-zinc-500 disabled:opacity-30"
            >
              <RotateCcw className="h-3 w-3" />
              Discard unsaved changes
            </button>
            <button
              disabled={!unpublished || !canEdit}
              onClick={() => setRestore(true)}
              className="hover:text-primary text-[10px] font-semibold text-zinc-500 disabled:opacity-30"
            >
              Restore published content
            </button>
          </div>
          {restore && (
            <div className="mt-3 rounded-lg bg-amber-50 p-3 text-[11px] leading-5 text-amber-900">
              Replace the editor content with the current live version? You can
              save it as a new draft.
              <div className="mt-2 flex gap-4">
                <button
                  onClick={() => {
                    setValues(record.published);
                    setRestore(false);
                    setNotice("");
                  }}
                  className="font-bold"
                >
                  Restore live version
                </button>
                <button onClick={() => setRestore(false)}>Cancel</button>
              </div>
            </div>
          )}
        </section>
        <section className="border-primary/10 bg-primary/5 rounded-2xl border p-5">
          <h2 className="text-primary flex items-center gap-2 text-xs font-bold">
            <CircleHelp className="h-4 w-4" />A few helpful things
          </h2>
          <p className="mt-3 text-[11px] leading-6 text-zinc-500">
            Save draft keeps your work private. Preview shows changes as you
            type. Publish updates the live website. Repeated copy or links
            within this page share the same field. Use Ctrl / ⌘ + S to save a
            draft.
          </p>
          {page.collection && (
            <Link
              href={page.collection.href}
              className="text-primary mt-3 inline-flex items-center gap-1.5 text-xs font-bold"
            >
              {page.collection.title}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}
