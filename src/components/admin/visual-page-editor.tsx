"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ImageIcon,
  Link2,
  Loader2,
  Maximize2,
  Minimize2,
  Monitor,
  MousePointer2,
  PanelRight,
  Pencil,
  RotateCcw,
  Search,
  Smartphone,
  Tablet,
  Type,
  X,
} from "lucide-react";
import { ImageUploader } from "@/components/admin/image-uploader";
import {
  type ContentField,
  type ContentValues,
  type WebsitePage,
} from "@/lib/cms-shared";

const fieldClass =
  "w-full rounded-xl border border-zinc-200 bg-white px-3 py-3 text-sm leading-6 text-zinc-800 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/5 disabled:opacity-50";

export function VisualPageEditor({
  page,
  values,
  onChange,
  disabled,
  onSave,
  busy,
  previewOnly = false,
}: {
  page: WebsitePage;
  values: ContentValues;
  onChange: (key: string, value: string, original: string) => void;
  disabled: boolean;
  onSave: (action: "draft" | "publish") => void;
  busy: boolean;
  previewOnly?: boolean;
}) {
  const [selectedKey, setSelectedKey] = useState("");
  const [linkedKey, setLinkedKey] = useState("");
  const [altKey, setAltKey] = useState("");
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">(
    "desktop",
  );
  const [fullScreen, setFullScreen] = useState(false);
  const [width, setWidth] = useState(800);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [browse, setBrowse] = useState(false);
  const [unknown, setUnknown] = useState(false);
  const [inlineKey, setInlineKey] = useState("");
  const canvas = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const previewPath = page.path === "*" ? "/" : page.path;
  const viewport =
    device === "desktop" ? 1280 : device === "tablet" ? 768 : 390;
  const scale = Math.min(1, Math.max(0.15, (width - 32) / viewport));
  const selected = page.fields.find((field) => field.key === selectedKey);
  const linked =
    linkedKey !== selectedKey
      ? page.fields.find((field) => field.key === linkedKey)
      : undefined;
  const alt = page.fields.find((field) => field.key === altKey);
  const list = page.fields.filter((field) =>
    `${field.label} ${field.group} ${values[field.key] ?? field.defaultValue}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  const updatePreview = useCallback(() => {
    iframe.current?.contentWindow?.postMessage(
      {
        type: "casilica:preview",
        path: previewPath,
        visual: !previewOnly,
        shared: page.path === "*",
        selectedKey,
        editable: !disabled,
        values: Object.fromEntries(
          page.fields.map((field) => [
            field.key,
            values[field.key] ?? field.defaultValue,
          ]),
        ),
      },
      window.location.origin,
    );
  }, [
    page.fields,
    page.path,
    previewPath,
    selectedKey,
    values,
    previewOnly,
    disabled,
  ]);

  useEffect(() => {
    if (!canvas.current) return;
    const observer = new ResizeObserver((entries) =>
      setWidth(entries[0].contentRect.width),
    );
    observer.observe(canvas.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    updatePreview();
    function receive(event: MessageEvent) {
      if (
        event.origin !== window.location.origin ||
        event.source !== iframe.current?.contentWindow
      )
        return;
      if (event.data?.type === "casilica:preview-ready") {
        setLoaded(true);
        updatePreview();
      }
      if (event.data?.type === "casilica:save") onSave("draft");
      if (
        event.data?.type === "casilica:inline-state" &&
        event.data.path === previewPath
      )
        setInlineKey(typeof event.data.key === "string" ? event.data.key : "");
      if (
        event.data?.type === "casilica:change" &&
        event.data.path === previewPath &&
        !disabled
      ) {
        const field = page.fields.find(
          (item) => item.key === event.data.key && item.kind === "text",
        );
        if (
          field &&
          typeof event.data.value === "string" &&
          event.data.value.length <= 20000
        )
          onChange(field.key, event.data.value, field.defaultValue);
      }
      if (
        event.data?.type === "casilica:select" &&
        event.data.path === previewPath
      ) {
        const exists = page.fields.some(
          (field) => field.key === event.data.key,
        );
        setUnknown(!exists);
        if (exists) {
          setSelectedKey(event.data.key);
          setLinkedKey(event.data.linkKey ?? "");
          setAltKey(event.data.altKey ?? "");
          setBrowse(false);
        }
      }
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [page.fields, previewPath, updatePreview, onSave, onChange, disabled]);
  useEffect(() => {
    if (!fullScreen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFullScreen(false);
    };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", escape);
    };
  }, [fullScreen]);

  function choose(field: ContentField) {
    setSelectedKey(field.key);
    setLinkedKey("");
    setAltKey("");
    setUnknown(false);
    setBrowse(false);
    const doc = iframe.current?.contentDocument;
    const element = doc?.querySelector(`[data-cms-key="${field.key}"]`);
    element?.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  function renderField(field: ContentField) {
    const value = values[field.key] ?? field.defaultValue;
    return (
      <div key={field.key} className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={`visual-${field.key}`}
            className="text-[11px] font-semibold text-zinc-600"
          >
            {field.label}
          </label>
          {value !== field.defaultValue && (
            <button
              type="button"
              disabled={disabled}
              onClick={() =>
                onChange(field.key, field.defaultValue, field.defaultValue)
              }
              className="hover:text-primary flex items-center gap-1 text-[10px] text-zinc-400"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
        {field.kind === "image" ? (
          <ImageUploader
            label="Image"
            value={value}
            onChange={(url) =>
              onChange(field.key, url || field.defaultValue, field.defaultValue)
            }
          />
        ) : field.kind === "link" ? (
          <input
            id={`visual-${field.key}`}
            value={value}
            onChange={(event) =>
              onChange(field.key, event.target.value, field.defaultValue)
            }
            maxLength={20000}
            className={`${fieldClass} font-mono text-xs`}
          />
        ) : (
          <textarea
            id={`visual-${field.key}`}
            value={value}
            onChange={(event) =>
              onChange(field.key, event.target.value, field.defaultValue)
            }
            maxLength={20000}
            rows={value.length > 160 ? 8 : 4}
            className={`${fieldClass} resize-y`}
          />
        )}
        {field.kind === "text" && (
          <p className="text-right text-[10px] text-zinc-400 tabular-nums">
            {value.length} characters
          </p>
        )}
      </div>
    );
  }

  return (
    <section
      aria-label="Visual page editor"
      className={
        fullScreen
          ? "fixed inset-0 z-[80] flex flex-col bg-[#eef1ef] p-3 sm:p-5"
          : "overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border-b border-zinc-200 bg-white px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="bg-primary/10 text-primary flex h-7 w-7 items-center justify-center rounded-lg">
            <MousePointer2 className="h-3.5 w-3.5" />
          </span>
          <span className="text-xs font-bold text-zinc-700">Visual editor</span>
          <span className="hidden text-[10px] text-zinc-400 xl:inline">
            Click text and start typing
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg bg-zinc-100 p-1">
            {(
              [
                { id: "desktop", icon: Monitor },
                { id: "tablet", icon: Tablet },
                { id: "mobile", icon: Smartphone },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                aria-label={`${item.id} canvas`}
                aria-pressed={device === item.id}
                onClick={() => setDevice(item.id)}
                className={`rounded-md p-1.5 transition ${device === item.id ? "text-primary bg-white shadow-sm" : "text-zinc-400 hover:text-zinc-700"}`}
              >
                <item.icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
          <span className="hidden font-mono text-[10px] text-zinc-400 sm:inline">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={() => setFullScreen(!fullScreen)}
            aria-label={fullScreen ? "Exit full screen" : "Full screen editor"}
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100"
          >
            {fullScreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
          {fullScreen && (
            <button
              disabled={disabled || busy}
              onClick={() => onSave("draft")}
              className="rounded-lg bg-[#153e35] px-3 py-2 text-xs font-semibold text-white disabled:opacity-40"
            >
              {busy ? "Saving…" : "Save draft"}
            </button>
          )}
        </div>
      </div>
      <div
        className={`grid min-h-0 flex-1 ${previewOnly ? "" : "lg:grid-cols-[minmax(0,1fr)_300px]"} ${fullScreen ? "overflow-auto" : ""}`}
      >
        <div
          ref={canvas}
          className="relative min-w-0 overflow-hidden bg-[#e9eeeb] bg-[radial-gradient(#bcc7c0_0.7px,transparent_0.7px)] bg-[size:12px_12px]"
        >
          {inlineKey && !previewOnly && (
            <div className="absolute top-14 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-zinc-200 bg-white px-3 py-2 whitespace-nowrap shadow-xl">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold text-zinc-600">
                <Type className="text-primary h-3.5 w-3.5" />
                Typing on page
              </span>
              <span className="hidden text-[9px] text-zinc-400 sm:inline">
                Enter to finish · Esc to undo
              </span>
              <button
                onMouseDown={(event) => event.preventDefault()}
                onClick={() =>
                  iframe.current?.contentWindow?.postMessage(
                    { type: "casilica:finish-inline" },
                    window.location.origin,
                  )
                }
                className="rounded-lg bg-[#153e35] px-2.5 py-1.5 text-[10px] font-semibold text-white"
              >
                Done
              </button>
            </div>
          )}
          <div className="flex h-10 items-center justify-center gap-2 border-b border-zinc-200/80 bg-white/60 font-mono text-[9px] text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {previewPath}
            <span className="ml-2 rounded bg-white px-1.5 py-0.5 font-sans text-[8px] tracking-wider uppercase">
              Private draft
            </span>
          </div>
          <div
            className="relative mx-auto my-4 overflow-hidden rounded-lg border border-zinc-300/80 bg-white shadow-[0_15px_40px_rgba(17,55,36,0.12)]"
            style={{
              width: viewport * scale,
              height: fullScreen ? "calc(100vh - 155px)" : 690,
            }}
          >
            {!loaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white text-xs text-zinc-400">
                <Loader2 className="text-primary h-6 w-6 animate-spin" />
                Loading your page…
              </div>
            )}
            <iframe
              ref={iframe}
              src={`${previewPath}?cms-preview=1`}
              title={`${page.title} visual editing canvas`}
              onLoad={() => {
                setLoaded(true);
                updatePreview();
              }}
              className="origin-top-left border-0 bg-white"
              style={{
                width: viewport,
                maxWidth: "none",
                display: "block",
                height:
                  (fullScreen ? Math.max(600, windowHeight()) : 690) / scale,
                transform: `scale(${scale})`,
              }}
            />
          </div>
          <p className="mb-4 flex items-center justify-center gap-1.5 px-4 text-[10px] text-zinc-500">
            <MousePointer2 className="h-3 w-3" />
            Click text to type · Click images to replace · Scroll to explore
          </p>
        </div>
        {!previewOnly && (
          <aside
            aria-label="Content inspector"
            className="min-w-0 border-t border-zinc-200 bg-white lg:border-t-0 lg:border-l"
          >
            <div className="flex h-10 items-center justify-between border-b border-zinc-100 px-4">
              <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-zinc-500 uppercase">
                <PanelRight className="h-3 w-3" />
                Inspector
              </span>
              <button
                onClick={() => setBrowse(!browse)}
                aria-expanded={browse}
                className="text-primary flex items-center gap-1 text-[10px] font-semibold"
              >
                All content <ChevronDown className="h-3 w-3" />
              </button>
            </div>
            {browse ? (
              <div className="p-4">
                <div className="relative">
                  <Search className="absolute top-3 left-3 h-3 w-3 text-zinc-400" />
                  <input
                    aria-label="Find content to edit"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Find text or images…"
                    className="focus:border-primary w-full rounded-lg border border-zinc-200 py-2.5 pr-3 pl-8 text-[11px] outline-none"
                  />
                </div>
                <div className="mt-3 max-h-[600px] space-y-1 overflow-auto">
                  {list.map((field) => (
                    <button
                      key={field.key}
                      onClick={() => choose(field)}
                      className={`hover:bg-primary/5 flex w-full items-start gap-2 rounded-lg p-2.5 text-left transition ${selectedKey === field.key ? "bg-primary/5" : ""}`}
                    >
                      <span className="mt-0.5 text-zinc-400">
                        {field.kind === "image" ? (
                          <ImageIcon className="h-3 w-3" />
                        ) : field.kind === "link" ? (
                          <Link2 className="h-3 w-3" />
                        ) : (
                          <Type className="h-3 w-3" />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[9px] text-zinc-400">
                          {field.group} · {field.label}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-[11px] leading-5 break-words text-zinc-700">
                          {values[field.key] ?? field.defaultValue}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : selected ? (
              <div className="space-y-6 p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-primary text-[9px] font-semibold tracking-wider uppercase">
                      {selected.group}
                    </span>
                    <h2 className="mt-1.5 flex items-center gap-2 text-base font-bold tracking-tight text-zinc-900">
                      {selected.kind === "image" ? (
                        <ImageIcon className="h-4 w-4" />
                      ) : selected.kind === "link" ? (
                        <Link2 className="h-4 w-4" />
                      ) : (
                        <Type className="h-4 w-4" />
                      )}
                      {selected.kind === "image"
                        ? "Edit image"
                        : selected.kind === "link"
                          ? "Edit link"
                          : "Edit text"}
                    </h2>
                  </div>
                  <button
                    aria-label="Deselect element"
                    onClick={() => setSelectedKey("")}
                    className="p-1 text-zinc-400"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <fieldset disabled={disabled} className="space-y-6">
                  {renderField(selected)}
                  {alt && alt.key !== selected.key && (
                    <div className="border-t border-zinc-100 pt-5">
                      {renderField(alt)}
                    </div>
                  )}
                  {linked && (
                    <div className="border-t border-zinc-100 pt-5">
                      <p className="text-primary mb-3 flex items-center gap-1.5 text-[10px] font-semibold">
                        <ArrowUpRight className="h-3 w-3" />
                        Button destination
                      </p>
                      {renderField(linked)}
                    </div>
                  )}
                </fieldset>
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3 text-[10px] leading-5 text-emerald-800">
                  <Check className="mr-1 inline h-3 w-3" />
                  Changes appear on the page as you type. Publish when you’re
                  ready to go live.
                </div>
                <p className="text-[10px] leading-5 text-zinc-400">
                  Repeated text and images on this page share a field. Header
                  and footer are managed in site settings.
                </p>
              </div>
            ) : (
              <div className="flex min-h-[440px] flex-col items-center justify-center px-6 py-10 text-center">
                <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-zinc-100">
                  <div className="space-y-2">
                    <div className="h-2 w-10 rounded bg-zinc-300" />
                    <div className="h-1.5 w-10 rounded bg-zinc-200" />
                    <div className="h-1.5 w-7 rounded bg-zinc-200" />
                  </div>
                  <span className="absolute -right-2 -bottom-2 flex h-8 w-8 items-center justify-center rounded-xl bg-[#153e35] text-white shadow-lg">
                    <MousePointer2 className="h-4 w-4" />
                  </span>
                </div>
                <h2 className="text-base font-bold tracking-tight text-zinc-800">
                  Point. Click. Make it yours.
                </h2>
                <p className="mt-3 text-xs leading-6 text-zinc-400">
                  Click text and type directly on the page. Select an image or
                  button to see its editing controls here.
                </p>
                {unknown && (
                  <p className="mt-3 rounded-lg bg-amber-50 p-3 text-[10px] leading-5 text-amber-800">
                    This item is controlled by the page layout. Choose editable
                    content from the list.
                  </p>
                )}
                <button
                  onClick={() => setBrowse(true)}
                  className="text-primary mt-6 flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-semibold shadow-sm"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Browse page content
                </button>
              </div>
            )}
          </aside>
        )}
      </div>
    </section>
  );
}

function windowHeight() {
  return typeof window === "undefined" ? 780 : window.innerHeight - 155;
}
