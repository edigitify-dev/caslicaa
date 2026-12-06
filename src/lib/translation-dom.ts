import {
  createTranslationLookup,
  isTranslatableText,
  type TranslationDictionary,
} from "./translation";

const textRecords = new WeakMap<Text, { source: string; output: string }>();
const attributeRecords = new WeakMap<
  Element,
  Map<string, { source: string; output: string }>
>();
const attributes = [
  "alt",
  "title",
  "placeholder",
  "aria-label",
  "aria-description",
];
const protectedSelector =
  "[translate='no'], [data-no-translate], [contenteditable]:not([contenteditable='false']), script, style, noscript, code, pre";
const groupSelector = "h1, h2, h3, h4, h5, h6, p, legend, figcaption";

function protectedElement(element: Element | null) {
  return !element || Boolean(element.closest(protectedSelector));
}

/** Update text in place, preserving React nodes, submitted values, and links. */
export function createSiteTranslator(document: Document) {
  const view = document.defaultView!;
  let lookup = createTranslationLookup({});
  let language = "en";
  let destroyed = false;
  let scheduled = false;
  const pending = new Set<Node>();
  function sourceRecord(node: Text) {
    let record = textRecords.get(node);
    if (!record) {
      record = { source: node.data, output: node.data };
      textRecords.set(node, record);
    } else if (node.data !== record.output) record.source = node.data;
    return record;
  }
  function richText(node: Element) {
    if (language === "en" || !node.matches(groupSelector)) return false;
    const children = [...node.querySelectorAll("*")];
    if (
      children.some(
        (child) =>
          !child.closest("svg") &&
          (!/^(SPAN|STRONG|B|EM|I|SMALL|BR|WBR|SUP|SUB)$/.test(child.tagName) ||
            protectedElement(child)),
      )
    )
      return false;
    const nodes: Text[] = [];
    function original(root: Node): string {
      if (root.nodeType === 3) {
        const text = root as Text;
        nodes.push(text);
        return sourceRecord(text).source;
      }
      if (
        root.nodeType === 1 &&
        (root as Element).tagName.toLowerCase() === "svg"
      )
        return "";
      if (root.nodeType === 1 && (root as Element).tagName === "BR") return " ";
      return [...root.childNodes].map(original).join("");
    }
    const source = original(node);
    const meaningful = nodes.filter((text) => sourceRecord(text).source.trim());
    if (meaningful.length < 2) return false;
    const translated = lookup.resolve(source);
    if (translated === undefined) return false;
    // Translate the complete sentence for word order, keeping all React text
    // nodes and emphasis elements in place. No innerHTML or node replacement.
    const chunks = translated.includes(" ")
      ? (translated.match(/\S+\s*/g) ?? [translated])
      : Array.from(translated);
    const total = meaningful.reduce(
      (sum, text) => sum + sourceRecord(text).source.trim().length,
      0,
    );
    let weight = 0,
      offset = 0;
    meaningful.forEach((text, index) => {
      const record = sourceRecord(text);
      weight += record.source.trim().length;
      const end =
        index === meaningful.length - 1
          ? chunks.length
          : Math.round((weight / total) * chunks.length);
      const output = chunks.slice(offset, end).join("");
      offset = end;
      if (text.data !== output) text.data = output;
      record.output = output;
    });
    // Whitespace between React children belongs to the English sentence. The
    // complete translation already supplies its own spacing (or none in CJK).
    for (const text of nodes) {
      const record = sourceRecord(text);
      if (record.source.trim()) continue;
      if (text.data) text.data = "";
      record.output = "";
    }
    for (const child of children) element(child);
    return true;
  }
  function text(node: Text) {
    if (protectedElement(node.parentElement)) return;
    let record = textRecords.get(node);
    if (!record) {
      if (!isTranslatableText(node.data)) return;
      record = { source: node.data, output: node.data };
      textRecords.set(node, record);
    } else if (node.data !== record.output) record.source = node.data;
    // An option without an explicit value derives its submitted value from its label.
    const option = node.parentElement;
    if (
      language !== "en" &&
      option?.tagName === "OPTION" &&
      !option.hasAttribute("value")
    )
      option.setAttribute("value", option.textContent ?? "");
    const translated =
      language === "en" ? record.source : lookup.translate(record.source);
    if (node.data !== translated) node.data = translated;
    record.output = translated;
  }
  function element(node: Element) {
    if (protectedElement(node)) return;
    const names = [...attributes];
    if (
      node.tagName === "INPUT" &&
      /^(button|submit|reset)$/i.test(node.getAttribute("type") ?? "")
    )
      names.push("value");
    for (const name of names) {
      const current = node.getAttribute(name);
      const records =
        attributeRecords.get(node) ??
        new Map<string, { source: string; output: string }>();
      if (current === null) {
        records.delete(name);
        continue;
      }
      let record = records.get(name);
      if (!record) {
        if (!isTranslatableText(current)) continue;
        record = { source: current, output: current };
        records.set(name, record);
        attributeRecords.set(node, records);
      } else if (current !== record.output) record.source = current;
      const translated =
        language === "en" ? record.source : lookup.translate(record.source);
      if (current !== translated) node.setAttribute(name, translated);
      record.output = translated;
    }
  }
  function visit(root: Node) {
    if (root.nodeType === 3) {
      text(root as Text);
      return;
    }
    if (root.nodeType === 1) {
      const node = root as Element;
      if (protectedElement(node)) return;
      element(node);
      if (richText(node)) return;
    }
    for (const child of Array.from(root.childNodes)) visit(child);
  }
  function collect(mutations: MutationRecord[]) {
    for (const mutation of mutations) {
      if (mutation.type === "characterData" || mutation.type === "attributes") {
        const parent =
          mutation.target.nodeType === 1
            ? (mutation.target as Element)
            : mutation.target.parentElement;
        pending.add(parent?.closest(groupSelector) ?? mutation.target);
      } else {
        const group = (mutation.target as Element).closest?.(groupSelector);
        if (group) pending.add(group);
        else mutation.addedNodes.forEach((node) => pending.add(node));
      }
    }
  }
  const observer = new view.MutationObserver((mutations) => {
    if (destroyed) return;
    collect(mutations);
    if (scheduled || !pending.size) return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      if (destroyed || !pending.size) return;
      collect(observer.takeRecords());
      observer.disconnect();
      const roots = [...pending].filter(
        (node) =>
          ![...pending].some(
            (parent) => parent !== node && parent.contains(node),
          ),
      );
      pending.clear();
      for (const node of roots) if (node.isConnected) visit(node);
      observe();
    });
  });
  function observe() {
    if (!destroyed)
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: attributes,
      });
  }
  observe();
  return {
    setLanguage(code: string, dictionary: TranslationDictionary = {}) {
      if (destroyed) return;
      language = code;
      lookup = createTranslationLookup(dictionary);
      observer.disconnect();
      pending.clear();
      document.documentElement.lang = code;
      document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
      visit(document.body);
      const title = document.head.querySelector("title");
      if (title) visit(title);
      observe();
    },
    destroy() {
      destroyed = true;
      observer.disconnect();
      pending.clear();
    },
  };
}
