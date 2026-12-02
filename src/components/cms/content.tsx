"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useId,
  useLayoutEffect,
  type ReactNode,
  type ComponentProps,
  type AnchorHTMLAttributes,
} from "react";
import { usePathname } from "next/navigation";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import {
  contentKey,
  type ContentValues,
  type ContentKind,
} from "@/lib/cms-shared";
import { siteConfig } from "@/config/site";
import { isR2AssetUrl, resolveAssetUrl } from "@/lib/asset-urls";

const ContentContext = createContext<ContentValues>({});
const SharedContentContext = createContext<ContentValues>({});
const VisualContext = createContext({
  enabled: false,
  shared: false,
  selectedKey: "",
  editingKey: "",
  editingId: "",
  finishEditing: () => {},
});

export function WebsiteContentProvider({
  pages,
  children,
}: {
  pages: Record<string, ContentValues>;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [editingKey, setEditingKey] = useState("");
  const [editingId, setEditingId] = useState("");
  const [preview, setPreview] = useState<{
    path: string;
    values: ContentValues;
    shared: boolean;
    visual: boolean;
    selectedKey: string;
    editable: boolean;
  } | null>(null);
  useEffect(() => {
    if (
      window.parent === window ||
      !new URLSearchParams(window.location.search).has("cms-preview")
    )
      return;
    function receive(event: MessageEvent) {
      if (
        event.origin !== window.location.origin ||
        event.source !== window.parent
      )
        return;
      if (event.data?.type === "casilica:finish-inline") {
        if (document.activeElement instanceof HTMLElement)
          document.activeElement.blur();
        setEditingKey("");
        return;
      }
      if (
        event.data?.type !== "casilica:preview" ||
        event.data.path !== window.location.pathname
      )
        return;
      const values = event.data.values;
      if (
        !values ||
        typeof values !== "object" ||
        Array.isArray(values) ||
        Object.values(values).some((v) => typeof v !== "string")
      )
        return;
      setPreview({
        path: event.data.path,
        values,
        shared: event.data.shared === true,
        visual: event.data.visual === true,
        editable: event.data.editable === true,
        selectedKey:
          typeof event.data.selectedKey === "string"
            ? event.data.selectedKey
            : "",
      });
      setEditingKey((current) =>
        event.data.visual &&
        event.data.editable &&
        event.data.selectedKey === current
          ? current
          : "",
      );
    }
    window.addEventListener("message", receive);
    window.parent.postMessage(
      { type: "casilica:preview-ready" },
      window.location.origin,
    );
    return () => window.removeEventListener("message", receive);
  }, []);
  useEffect(() => {
    if (
      window.parent !== window &&
      new URLSearchParams(window.location.search).has("cms-preview")
    )
      window.parent.postMessage(
        {
          type: "casilica:inline-state",
          path: window.location.pathname,
          key: editingKey,
        },
        window.location.origin,
      );
  }, [editingKey]);
  useEffect(() => {
    if (!preview?.visual) return;
    function select(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const elements = document.elementsFromPoint(event.clientX, event.clientY);
      const element =
        event.target.closest<HTMLElement>(
          '[data-cms-kind="text"][data-cms-key]',
        ) ??
        (elements.find((item) =>
          item.matches('[data-cms-kind="text"][data-cms-key]'),
        ) as HTMLElement | undefined) ??
        event.target.closest<HTMLElement>("img[data-cms-key]") ??
        (elements.find((item) => item.matches("img[data-cms-key]")) as
          HTMLElement | undefined) ??
        event.target.closest<HTMLElement>("[data-cms-key]");
      if (element) {
        if (!element.isContentEditable) event.preventDefault();
        event.stopPropagation();
        const key = element.dataset.cmsKey ?? "";
        if (
          preview?.editable &&
          element.dataset.cmsKind === "text" &&
          Object.hasOwn(preview.values, key)
        ) {
          setEditingId(element.dataset.cmsInstance ?? "");
          setEditingKey(key);
        } else setEditingKey("");
        window.parent.postMessage(
          {
            type: "casilica:select",
            key: element.dataset.cmsKey,
            linkKey: element.closest("a")?.dataset.cmsKey,
            altKey: element.dataset.cmsAltKey,
            path: window.location.pathname,
          },
          window.location.origin,
        );
      } else if (
        event.target.closest("a") ||
        event.target.closest("form button")
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    }
    document.addEventListener("click", select, true);
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "s") {
        event.preventDefault();
        window.parent.postMessage(
          { type: "casilica:save" },
          window.location.origin,
        );
      }
      if (
        !event.defaultPrevented &&
        (event.key === "Enter" || event.key === " ") &&
        event.target instanceof HTMLElement &&
        event.target.dataset.cmsKey &&
        !event.target.isContentEditable
      ) {
        event.preventDefault();
        event.target.click();
      }
    };
    document.addEventListener("keydown", shortcut);
    return () => {
      document.removeEventListener("click", select, true);
      document.removeEventListener("keydown", shortcut);
    };
  }, [preview]);
  const template = pathname.startsWith("/products/")
    ? "/products/[slug]"
    : pathname.startsWith("/applications/")
      ? "/applications/[slug]"
      : "";
  const values = {
    ...pages[template],
    ...pages[pathname],
    ...(preview?.path === pathname && !preview.shared ? preview.values : {}),
  };
  const shared = {
    ...pages["*"],
    ...(preview?.path === pathname && preview.shared ? preview.values : {}),
  };
  return (
    <SharedContentContext.Provider value={shared}>
      <ContentContext.Provider value={values}>
        <VisualContext.Provider
          value={{
            enabled: preview?.visual === true && !preview.shared,
            shared: preview?.visual === true && preview.shared,
            selectedKey: preview?.selectedKey ?? "",
            editingKey,
            editingId,
            finishEditing: () => setEditingKey(""),
          }}
        >
          {preview?.visual && (
            <style>{`[data-cms-key] { cursor: pointer !important; transition: outline-color .15s; } [data-cms-key]:hover { outline: 2px dashed #39ad48 !important; outline-offset: 4px; } [data-cms-selected="true"] { outline: 3px solid #39ad48 !important; outline-offset: 4px; } [data-cms-key][contenteditable="plaintext-only"] { cursor: text !important; caret-color: #39ad48; outline: 2px solid #39ad48 !important; outline-offset: 5px; border-radius: 2px; min-width: 1ch; } html { scroll-behavior: auto !important; }`}</style>
          )}
          {children}
        </VisualContext.Provider>
      </ContentContext.Provider>
    </SharedContentContext.Provider>
  );
}

export function SharedContentScope({ children }: { children: ReactNode }) {
  const shared = useContext(SharedContentContext);
  const visual = useContext(VisualContext);
  return (
    <ContentContext.Provider value={shared}>
      <VisualContext.Provider value={{ ...visual, enabled: visual.shared }}>
        {children}
      </VisualContext.Provider>
    </ContentContext.Provider>
  );
}

export function useContent(
  value: string,
  kind: ContentKind = "text",
  key?: string,
) {
  const content = useContext(ContentContext);
  return content[key ?? contentKey(value, kind)] ?? value;
}

export function useVisualEditing() {
  return useContext(VisualContext).enabled;
}

export function CmsText({
  children,
  cmsKey,
}: {
  children: string | number | null | undefined;
  cmsKey?: string;
}) {
  const value = String(children ?? "");
  const resolved = useContent(value, "text", cmsKey);
  const visual = useContext(VisualContext);
  const key = cmsKey ?? contentKey(value);
  const text =
    resolved === value
      ? value
      : `${value.match(/^\s*/)?.[0] ?? ""}${resolved}${value.match(/\s*$/)?.[0] ?? ""}`;
  if (visual.enabled && value.trim())
    return <InlineEditableText fieldKey={key} text={resolved} />;
  // A fragment keeps the existing typography and layout intact.
  return <>{text}</>;
}

function InlineEditableText({
  fieldKey,
  text,
}: {
  fieldKey: string;
  text: string;
}) {
  const visual = useContext(VisualContext);
  const [initialText] = useState(text);
  const instance = useId();
  const element = useRef<HTMLSpanElement>(null);
  const original = useRef(text);
  const composing = useRef(false);
  const editing =
    visual.editingKey === fieldKey && visual.editingId === instance;
  function notify(value: string) {
    window.parent.postMessage(
      {
        type: "casilica:change",
        path: window.location.pathname,
        key: fieldKey,
        value,
      },
      window.location.origin,
    );
  }
  useLayoutEffect(() => {
    const node = element.current;
    // React never replaces the active text node, preserving caret position and native undo.
    if (
      node &&
      document.activeElement !== node &&
      !composing.current &&
      node.textContent !== text
    )
      node.textContent = text;
  }, [text, editing]);
  useLayoutEffect(() => {
    const node = element.current;
    if (!editing || !node) return;
    original.current = node.textContent ?? "";
    node.focus({ preventScroll: true });
    const range = document.createRange();
    range.selectNodeContents(node);
    range.collapse(false);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }, [editing]);
  return (
    <span
      ref={element}
      data-cms-key={fieldKey}
      data-cms-instance={instance}
      data-cms-kind="text"
      data-cms-selected={visual.selectedKey === fieldKey ? "true" : undefined}
      contentEditable={editing ? "plaintext-only" : false}
      suppressContentEditableWarning
      spellCheck={editing}
      tabIndex={0}
      title={
        editing
          ? "Type to edit · Enter to finish · Esc to cancel"
          : "Click and type to edit text"
      }
      onInput={(event) => {
        if (!composing.current) notify(event.currentTarget.textContent ?? "");
      }}
      onCompositionStart={() => {
        composing.current = true;
      }}
      onCompositionEnd={(event) => {
        composing.current = false;
        notify(event.currentTarget.textContent ?? "");
      }}
      onBlur={() => visual.finishEditing()}
      onDrop={(event) => event.preventDefault()}
      onPaste={(event) => {
        event.preventDefault();
        const value = event.clipboardData.getData("text/plain");
        const selection = window.getSelection();
        if (
          !selection?.rangeCount ||
          !event.currentTarget.contains(selection.anchorNode)
        )
          return;
        const range = selection.getRangeAt(0);
        range.deleteContents();
        const inserted = document.createTextNode(value);
        range.insertNode(inserted);
        range.setStartAfter(inserted);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
        notify(event.currentTarget.textContent ?? "");
      }}
      onKeyDown={(event) => {
        if (!editing || event.nativeEvent.isComposing) return;
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          event.currentTarget.blur();
        }
        if (event.key === "Escape") {
          event.preventDefault();
          event.currentTarget.textContent = original.current;
          notify(original.current);
          event.currentTarget.blur();
        }
      }}
    >
      {initialText}
    </span>
  );
}

export function CmsImage({
  cmsKey,
  ...props
}: ImageProps & { cmsKey?: string | false }) {
  const original = typeof props.src === "string" ? props.src : "";
  const override = useContent(original, "image", cmsKey || undefined);
  // Catalog-managed images must follow their source even if a page has old edits.
  const src = cmsKey === false ? original : override;
  const alt = useContent(props.alt);
  const changed = original !== src;
  const contentSrc = original ? src || original : props.src;
  const resolvedSrc =
    typeof contentSrc === "string" ? resolveAssetUrl(contentSrc) : contentSrc;
  const [failedSrc, setFailedSrc] = useState<ImageProps["src"] | null>(null);
  const unoptimized =
    changed ||
    props.unoptimized ||
    (typeof resolvedSrc === "string" && isR2AssetUrl(resolvedSrc)) ||
    failedSrc === resolvedSrc;
  const visual = useContext(VisualContext);
  const editable = visual.enabled && cmsKey !== false;
  const key = cmsKey || contentKey(original, "image");
  return (
    <Image
      {...props}
      src={resolvedSrc}
      alt={alt}
      unoptimized={unoptimized}
      onError={(event) => {
        // Retry the public source if the image optimization service is unavailable.
        // Matching the failed source keeps a new image eligible for optimization.
        if (!unoptimized) {
          setFailedSrc(resolvedSrc);
          return;
        }
        props.onError?.(event);
      }}
      data-cms-key={editable ? key : undefined}
      data-cms-alt-key={editable ? contentKey(props.alt) : undefined}
      data-cms-selected={
        editable && visual.selectedKey === key ? "true" : undefined
      }
    />
  );
}

// Native options must contain text, even inside the visual editor iframe.
export function CmsOption({
  children,
  ...props
}: Omit<ComponentProps<"option">, "children"> & { children: string }) {
  const label = useContent(children);
  return <option {...props}>{label}</option>;
}

export function CmsLink(props: ComponentProps<typeof Link>) {
  const original = typeof props.href === "string" ? props.href : "";
  const href = useContent(original, "link");
  const visual = useContext(VisualContext);
  return (
    <Link
      {...props}
      href={original ? href || original : props.href}
      data-cms-key={visual.enabled ? contentKey(original, "link") : undefined}
    />
  );
}

export function CmsAnchor(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const content = useContext(ContentContext);
  const visual = useContext(VisualContext);
  const original = props.href ?? "";
  let fallback = original;
  if (original === `mailto:${siteConfig.email}`)
    fallback = `mailto:${content[contentKey(siteConfig.email)] ?? siteConfig.email}`;
  if (original === `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`)
    fallback = `tel:${(content[contentKey(siteConfig.phone)] ?? siteConfig.phone).replace(/[^\d+]/g, "")}`;
  const href = content[contentKey(original, "link")] ?? fallback;
  return (
    <a
      {...props}
      href={href || props.href}
      data-cms-key={visual.enabled ? contentKey(original, "link") : undefined}
    />
  );
}
