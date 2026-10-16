"use client";

import { useEffect } from "react";

import { LANGUAGE_EVENT, getStoredLanguage, isSiteLanguage } from "@/lib/language";

import ar from "@/i18n/messages/ar.json";
import es from "@/i18n/messages/es.json";
import fr from "@/i18n/messages/fr.json";
import it from "@/i18n/messages/it.json";
import ja from "@/i18n/messages/ja.json";
import pt from "@/i18n/messages/pt.json";
import ru from "@/i18n/messages/ru.json";
import sv from "@/i18n/messages/sv.json";
import zhCN from "@/i18n/messages/zh-CN.json";
import homeAr from "@/i18n/messages/home.ar.json";
import homeEs from "@/i18n/messages/home.es.json";
import homeFr from "@/i18n/messages/home.fr.json";
import homeIt from "@/i18n/messages/home.it.json";
import homeJa from "@/i18n/messages/home.ja.json";
import homePt from "@/i18n/messages/home.pt.json";
import homeRu from "@/i18n/messages/home.ru.json";
import homeSv from "@/i18n/messages/home.sv.json";
import homeZhCN from "@/i18n/messages/home.zh-CN.json";
import contentAr from "@/i18n/messages/content.ar.json";
import contentEs from "@/i18n/messages/content.es.json";
import contentFr from "@/i18n/messages/content.fr.json";
import contentIt from "@/i18n/messages/content.it.json";
import contentJa from "@/i18n/messages/content.ja.json";
import contentPt from "@/i18n/messages/content.pt.json";
import contentRu from "@/i18n/messages/content.ru.json";
import contentSv from "@/i18n/messages/content.sv.json";
import contentZhCN from "@/i18n/messages/content.zh-CN.json";

type TranslationRecord = { source: string; translated: string };
type Dictionary = Record<string, string>;

declare global {
  interface Window {
    setSiteTranslation?: (language: string) => Promise<void>;
  }
}

const dictionaries: Record<string, Dictionary> = {
  "zh-CN": { ...zhCN, ...homeZhCN, ...contentZhCN },
  ru: { ...ru, ...homeRu, ...contentRu },
  ar: { ...ar, ...homeAr, ...contentAr },
  es: { ...es, ...homeEs, ...contentEs },
  ja: { ...ja, ...homeJa, ...contentJa },
  it: { ...it, ...homeIt, ...contentIt },
  sv: { ...sv, ...homeSv, ...contentSv },
  fr: { ...fr, ...homeFr, ...contentFr },
  pt: { ...pt, ...homePt, ...contentPt },
};

const records = new WeakMap<Text, TranslationRecord>();
const excludedTags = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "CODE", "PRE", "TEXTAREA", "INPUT", "OPTION"]);

function eligibleTextNode(node: Node): node is Text {
  if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) return false;
  const parent = node.parentElement;
  return Boolean(parent && !parent.closest("[translate='no'], [contenteditable='true'], svg") && !excludedTags.has(parent.tagName));
}

function translateString(source: string, dictionary: Dictionary) {
  const trimmed = source.trim();
  const translation = dictionary[trimmed];
  if (!translation) return source;
  const leading = source.match(/^\s*/)?.[0] ?? "";
  const trailing = source.match(/\s*$/)?.[0] ?? "";
  return `${leading}${translation}${trailing}`;
}

function createTranslator() {
  let activeLanguage = "en";
  let queued = new Set<Text>();
  let scheduled = false;

  const applyLanguage = async (language: string) => {
    activeLanguage = language;
    const dictionary = dictionaries[language] ?? {};
    const allText = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (allText.nextNode()) {
      const node = allText.currentNode;
      if (!eligibleTextNode(node)) continue;
      const record = records.get(node);
      if (!record) records.set(node, { source: node.data, translated: node.data });
      else if (node.data !== record.translated && node.data !== record.source) record.source = node.data;
      nodes.push(node);
    }

    for (const node of nodes) {
      const record = records.get(node);
      if (!record) continue;
      const nextText = language === "en" ? record.source : translateString(record.source, dictionary);
      if (node.data !== nextText) {
        node.data = nextText;
        observer.takeRecords();
      }
      record.translated = nextText;
    }
  };

  const queueNewText = (node: Node) => {
    if (eligibleTextNode(node)) {
      const record = records.get(node);
      if (!record || node.data !== record.translated) queued.add(node);
      return;
    }
    node.childNodes.forEach(queueNewText);
  };

  const scheduleQueued = () => {
    if (scheduled || queued.size === 0) return;
    scheduled = true;
    queueMicrotask(async () => {
      scheduled = false;
      queued = new Set<Text>();
      if (activeLanguage !== "en") await applyLanguage(activeLanguage);
    });
  };

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "characterData" && mutation.target instanceof Text) {
        const record = records.get(mutation.target);
        if (record && mutation.target.data !== record.translated) record.source = mutation.target.data;
        queueNewText(mutation.target);
      } else mutation.addedNodes.forEach(queueNewText);
    }
    scheduleQueued();
  });

  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  return {
    applyLanguage,
    // Must be called on unmount. A leaked observer keeps re-applying its old
    // language on every DOM change and fights the language the visitor picked.
    destroy() {
      observer.disconnect();
      queued = new Set<Text>();
      activeLanguage = "en";
    },
  };
}

export function SiteTranslator() {
  useEffect(() => {
    const translator = createTranslator();

    const apply = async (language: string) => {
      const code = isSiteLanguage(language) ? language : "en";
      document.documentElement.lang = code;
      document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
      await translator.applyLanguage(code === "en" || dictionaries[code] ? code : "en");
    };

    window.setSiteTranslation = apply;

    // Initial language = the visitor's last explicit choice from the navbar (default: English).
    const initial = getStoredLanguage();
    if (initial !== "en") void apply(initial);

    // The navbar switcher (and other tabs) are the only things that change the language.
    const onLanguageChange = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      void apply(isSiteLanguage(detail) ? detail : getStoredLanguage());
    };
    const onStorage = () => void apply(getStoredLanguage());
    window.addEventListener(LANGUAGE_EVENT, onLanguageChange);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener(LANGUAGE_EVENT, onLanguageChange);
      window.removeEventListener("storage", onStorage);
      translator.destroy();
      delete window.setSiteTranslation;
    };
  }, []);

  return null;
}
