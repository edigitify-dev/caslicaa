import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { load } from "cheerio";
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import {
  applications,
  getAllSubApplicationSlugs,
} from "../src/config/applications";
import {
  normalizeTranslationText,
  isTranslatableText,
} from "../src/lib/translation";

const destination = "src/i18n/source-manifest.json";
type Manifest = { sources: string[]; pages: Record<string, string[]> };
const previous: Manifest = fs.existsSync(destination)
  ? JSON.parse(fs.readFileSync(destination, "utf8"))
  : { sources: [], pages: {} };
const sources = new Set(previous.sources.filter(isTranslatableText));
const pageSources = previous.pages;
function saveManifest() {
  if (process.argv.includes("--check")) return;
  fs.writeFileSync(
    `${destination}.tmp`,
    JSON.stringify(
      { sources: [...sources].sort(), pages: pageSources },
      null,
      2,
    ) + "\n",
  );
  fs.renameSync(`${destination}.tmp`, destination);
}
function add(text: string, page?: Set<string>) {
  const value = normalizeTranslationText(text);
  if (!isTranslatableText(value)) return;
  sources.add(value);
  page?.add(value);
}

const manifest = JSON.parse(
  fs.readFileSync("src/config/cms/pages.json", "utf8"),
);
for (const page of manifest)
  for (const field of page.fields)
    if (field.kind === "text") add(field.defaultValue);
Object.keys(
  JSON.parse(fs.readFileSync("src/i18n/glossary.json", "utf8")),
).forEach((term) => add(term));
for (const filename of fs.readdirSync("src/i18n/messages")) {
  if (
    /^(?:home\.|content\.)?(?:ar|es|fr|it|ja|pt|ru|sv|zh-CN)\.json$/.test(
      filename,
    )
  ) {
    Object.keys(
      JSON.parse(fs.readFileSync(`src/i18n/messages/${filename}`, "utf8")),
    ).forEach((text) => add(text));
  }
}

const allowedAttributes =
  /^(?:alt|title|placeholder|aria-label|aria-description|label)$/;
const visibleProperty =
  /^(?:title|subtitle|description|summary|label|text|caption|unit|name|message|placeholder|heading|category|error|notice|department|location|type)$/i;
const messageCall =
  /(?:set(?:File)?Error|setNotice|Error|alert|confirm|useContent)$/;
function files(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory())
      return /(?:^|\/)(?:admin|fonts|i18n|api)(?:\/|$)/.test(filename)
        ? []
        : files(filename);
    return /\.(?:ts|tsx)$/.test(filename) ? [filename] : [];
  });
}
function decoded(text: string) {
  return load(`<body>${text}</body>`)("body").text();
}
for (const filename of [
  ...files("src/app"),
  ...files("src/app/api"),
  ...files("src/components"),
  ...files("src/config"),
  ...files("src/lib"),
]) {
  if (
    /translation|site-translator|language-switcher|\/auth\.ts$/.test(filename)
  )
    continue;
  const source = ts.createSourceFile(
    filename,
    fs.readFileSync(filename, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    filename.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  // Follow local message variables as well as inline strings. Validation often
  // assigns an error to a variable before passing it to setError/setFileError.
  const messageVariables = new Set<string>();
  function findMessageVariables(node: ts.Node) {
    if (
      (ts.isCallExpression(node) || ts.isNewExpression(node)) &&
      /^(?:set(?:File)?Error|setNotice|Error|alert|confirm)$/.test(
        node.expression.getText(source),
      )
    ) {
      const argument = node.arguments?.[0];
      if (argument && ts.isIdentifier(argument))
        messageVariables.add(argument.text);
    }
    ts.forEachChild(node, findMessageVariables);
  }
  findMessageVariables(source);
  function rendered(node: ts.Node): boolean {
    if (
      ts.isBinaryExpression(node.parent) &&
      (ts.isTypeOfExpression(node.parent.left) ||
        ts.isTypeOfExpression(node.parent.right))
    )
      return false;
    let attribute: ts.Node | undefined = node;
    while (attribute && !ts.isStatement(attribute)) {
      if (ts.isJsxAttribute(attribute))
        return allowedAttributes.test(attribute.name.getText(source));
      attribute = attribute.parent;
    }
    let current: ts.Node | undefined = node;
    while (current && !ts.isStatement(current)) {
      if (
        ts.isVariableDeclaration(current) &&
        ts.isIdentifier(current.name) &&
        messageVariables.has(current.name.text)
      )
        return true;
      if (
        ts.isBinaryExpression(current) &&
        current.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
        ts.isIdentifier(current.left) &&
        messageVariables.has(current.left.text)
      )
        return true;
      if (ts.isJsxAttribute(current))
        return allowedAttributes.test(current.name.getText(source));
      if (
        ts.isPropertyAssignment(current) &&
        visibleProperty.test(current.name.getText(source))
      )
        return true;
      if (ts.isJsxExpression(current)) return true;
      if (
        ts.isCallExpression(current) &&
        messageCall.test(current.expression.getText(source))
      )
        return true;
      if (
        ts.isNewExpression(current) &&
        /Error$/.test(current.expression.getText(source))
      )
        return true;
      current = current.parent;
    }
    return false;
  }
  function visit(node: ts.Node) {
    if (
      ts.isJsxElement(node) &&
      /^(style|script|code|pre)$/.test(
        node.openingElement.tagName.getText(source),
      )
    )
      return;
    if (ts.isJsxText(node)) add(decoded(node.getText(source)));
    else if (ts.isStringLiteralLike(node) && rendered(node)) add(node.text);
    else if (ts.isTemplateExpression(node) && rendered(node)) {
      let template = node.head.text;
      node.templateSpans.forEach((span, index) => {
        template += `{{${index}}}${span.literal.text}`;
      });
      add(template);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

async function main() {
  if (process.argv.includes("--live")) {
    config({ path: ".env.local", quiet: true });
    if (!process.env.DATABASE_URL)
      throw new Error("DATABASE_URL is required for the live content audit.");
    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql`
    SELECT 'products' AS kind, items::jsonb AS content FROM product_catalogs WHERE id='main'
    UNION ALL SELECT 'blogs', to_jsonb(blogs) FROM blogs
    UNION ALL SELECT 'case-studies', to_jsonb(case_studies) FROM case_studies
    UNION ALL SELECT 'careers', to_jsonb(jobs) FROM jobs WHERE is_active=true
    UNION ALL SELECT 'published', published::jsonb FROM website_pages
    UNION ALL SELECT 'catalogues', jsonb_build_object('label', label, 'specifications', specifications) FROM catalogue_files
  `;
    function strings(value: unknown, key = "") {
      if (
        /^(?:id|slug|objectKey|tokenHash|createdAt|updatedAt|publishedAt|created_at|updated_at|published_at|email|phone|revision)$/i.test(
          key,
        )
      )
        return;
      if (typeof value === "string") add(value);
      else if (Array.isArray(value))
        value.forEach((item) => strings(item, key));
      else if (value && typeof value === "object")
        Object.entries(value).forEach(([name, item]) => strings(item, name));
    }
    const routes = new Set<string>(
      manifest
        .filter((page: { path: string }) => page.path !== "*")
        .map((page: { path: string }) => page.path),
    );
    for (const app of applications) routes.add(`/applications/${app.slug}`);
    for (const slug of getAllSubApplicationSlugs())
      routes.add(`/applications/${slug}`);
    for (const row of rows) {
      strings(row.content);
      if (row.kind === "products") {
        // Use the saved catalogue, including added or removed products.
        for (const route of routes)
          if (route.startsWith("/products/")) routes.delete(route);
        for (const product of row.content)
          routes.add(`/products/${product.slug}`);
      } else if (row.kind !== "published" && row.kind !== "catalogues")
        routes.add(
          `/${row.kind === "blogs" ? "blog" : row.kind}/${row.content.slug}`,
        );
    }
    const pending = [...routes]
      .sort()
      .filter(
        (route) => !process.argv.includes("--resume") || !pageSources[route],
      );
    for (const stored of Object.keys(pageSources))
      if (!routes.has(stored)) delete pageSources[stored];
    const origin =
      process.env.I18N_AUDIT_ORIGIN || "https://casilica.vercel.app";
    let complete = 0;
    const failures: string[] = [];
    await Promise.all(
      Array.from({ length: 3 }, async () => {
        while (pending.length) {
          const route = pending.shift()!;
          try {
            let response: Response | undefined;
            for (let attempt = 0; attempt < 3; attempt++) {
              try {
                response = await fetch(`${origin}${route}`, {
                  signal: AbortSignal.timeout(25000),
                });
                if (response.ok) break;
              } catch {
                if (attempt === 2) throw new Error("Request timed out");
              }
            }
            if (!response?.ok) throw new Error(`HTTP ${response?.status}`);
            const html = await response.text();
            if (process.env.I18N_AUDIT_CACHE_DIR) {
              fs.mkdirSync(process.env.I18N_AUDIT_CACHE_DIR, {
                recursive: true,
              });
              fs.writeFileSync(
                path.join(
                  process.env.I18N_AUDIT_CACHE_DIR,
                  `${encodeURIComponent(route)}.html`,
                ),
                html,
              );
            }
            const $ = load(html);
            const texts = new Set<string>();
            add($("title").text(), texts);
            $(
              "script, style, noscript, code, pre, [translate='no'], [contenteditable]:not([contenteditable='false'])",
            ).remove();
            $("h1,h2,h3,h4,h5,h6,p,legend,figcaption").each((_, element) => {
              const clone = $(element).clone();
              clone.find("svg").remove();
              clone.find("br").replaceWith(" ");
              add(clone.text(), texts);
            });
            $("body *")
              .addBack()
              .each((_, element) => {
                for (const node of "children" in element
                  ? element.children
                  : [])
                  if (node.type === "text") add(node.data, texts);
                if (!("attribs" in element)) return;
                for (const [attribute, value] of Object.entries(
                  element.attribs,
                ))
                  if (allowedAttributes.test(attribute)) add(value, texts);
                if (
                  element.name === "input" &&
                  /^(submit|button|reset)$/.test(element.attribs.type ?? "")
                )
                  add(element.attribs.value ?? "", texts);
              });
            pageSources[route] = [...texts].sort();
            if (++complete % 15 === 0)
              console.log(
                `Audited ${complete}/${routes.size} pages; ${sources.size} distinct text entries.`,
              );
          } catch (error) {
            failures.push(
              `${route}: ${error instanceof Error ? error.message : "Failed"}`,
            );
          }
        }
      }),
    );
    saveManifest();
    if (failures.length)
      throw new Error(`Page audit incomplete:\n${failures.join("\n")}`);
  }
  if (process.argv.includes("--check")) {
    const recorded = new Set(previous.sources);
    const missing = [...sources].filter((source) => !recorded.has(source));
    if (missing.length)
      throw new Error(
        `New public copy needs translations. Run npm run i18n:collect and npm run i18n:generate:\n${missing.join("\n")}`,
      );
  }
  saveManifest();
  console.log(
    `Collected ${sources.size} text entries from source/CMS and ${Object.keys(pageSources).length} public pages.`,
  );
}
void main().catch((error) => {
  console.error(
    error instanceof Error ? error.message : "Content audit failed",
  );
  process.exitCode = 1;
});
