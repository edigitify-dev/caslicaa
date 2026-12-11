/** Catalog existing copy without changing public URLs or page layouts.
 * Run with: npx tsx scripts/build-content-manifest.ts
 * --migrate wraps existing text, links and images once. Subsequent runs rebuild the catalog.
 */
import ts from "typescript";
import fs from "node:fs";
import path from "node:path";
import {
  contentKey,
  normalizeContent,
  type ContentField,
  type ContentKind,
  type WebsitePage,
} from "../src/lib/cms-shared";
import { detailedProducts, getRelatedProducts } from "../src/config/products";
import { siteConfig } from "../src/config/site";
import { industries } from "../src/config/industries";
import { galleryCategories } from "../src/config/gallery";
import { withProductFields } from "../src/lib/cms-catalog";
import {
  applications,
  getAllSubApplicationSlugs,
  getApplicationBySlug,
  getIndustryApplicationHref,
} from "../src/config/applications";

const root = process.cwd();
const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
const program = ts.createProgram(parsed.fileNames, parsed.options);
const checker = program.getTypeChecker();
const migrate = process.argv.includes("--migrate");
const readable = (value: string) =>
  value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
const decode = (value: string) =>
  value.replace(
    /&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp|copy|ldquo|rdquo);/gi,
    (match, entity: string) => {
      if (entity.startsWith("#x"))
        return String.fromCodePoint(parseInt(entity.slice(2), 16));
      if (entity.startsWith("#"))
        return String.fromCodePoint(Number(entity.slice(1)));
      return (
        (
          {
            amp: "&",
            lt: "<",
            gt: ">",
            quot: '"',
            apos: "'",
            nbsp: " ",
            copy: "©",
            ldquo: "“",
            rdquo: "”",
          } as Record<string, string>
        )[entity] ?? match
      );
    },
  );
const textProperties =
  /^(title|subtitle|description|summary|overview|label|text|value|unit|suffix|name|email|phone|address|location|about|facility|alt|caption|eyebrow|headline|heading|quote|author|role|year|number|category|status|stat|technicalNote|client|industry|department|type|callout|code|modelSeries|dewPointRating|intro|conclusion|content|challenge|solution|cta|excerpt|readTime|publishedAt|authorName|authorRole|bulletPoints|keyTakeaways|keyIssues|results|solutionDetails|whyItHappens|howWeAddressIt|whereItShowsUp|effectsOfUncontrolledHumidity|causesOfUncontrolledHumidity|generalRecommendation|subApplications|benefits|features|responsibilities|requirements)$/i;
const files = new Map<
  string,
  { fields: ContentField[]; dependencies: string[] }
>();
const identifierCounts = new Map<string, Map<string, number>>();
const generatedRoutes: Record<string, string[]> = {
  "#": ["overview", "specifications", "applications", "related-equipment"],
  "tel:": [siteConfig.phone.replace(/[^\d+]/g, "")],
  "mailto:": [siteConfig.email],
  "/products/": detailedProducts.map((item) => item.slug),
  "/applications/": [
    ...applications.map((item) => item.slug),
    ...getAllSubApplicationSlugs(),
  ],
  "/industries/": industries.map((item) => item.slug),
};
function countsFor(source: ts.SourceFile) {
  const existing = identifierCounts.get(source.fileName);
  if (existing) return existing;
  const counts = new Map<string, number>();
  function count(node: ts.Node) {
    if (ts.isIdentifier(node))
      counts.set(node.text, (counts.get(node.text) ?? 0) + 1);
    ts.forEachChild(node, count);
  }
  count(source);
  identifierCounts.set(source.fileName, counts);
  return counts;
}

function scan(
  filename: string,
  subtree?: ts.Node,
  applyMigration = false,
): ContentField[] {
  const source = program.getSourceFile(filename)!;
  if (!source) return [];
  const fields = new Map<string, ContentField>();
  const edits: { start: number; end: number; value: string }[] = [];
  let wrapped = false;
  const group = readable(
    path
      .basename(filename)
      .replace(/\.(tsx|ts)$/, "")
      .replace(/^page$/, "Page content")
      .replace(/-section$/, ""),
  );
  function add(value: string, label: string, kind: ContentKind = "text") {
    const normalized = normalizeContent(value);
    if (!normalized) return;
    const key = contentKey(value, kind);
    const isIndustryCardImage =
      kind === "image" &&
      group === "Applications Tabs" &&
      value.startsWith("/home/industry-");
    const fieldLabel = isIndustryCardImage
      ? `${readable(
          path
            .basename(value)
            .replace(/^industry-/, "")
            .replace(/\.[^.]+$/, ""),
        )} Card Image`
      : readable(label);
    fields.set(key, {
      key,
      label: fieldLabel,
      group: isIndustryCardImage ? "Industry Cards" : group,
      kind,
      defaultValue: normalized,
    });
  }
  // Follow constants used by rendered copy. Conditional labels, asserted
  // lists and lookup maps otherwise disappear from the heuristic catalog.
  function renderedValues(
    node: ts.Node,
    label: string,
    kind: ContentKind = "text",
    seen = new Set<ts.Node>(),
  ) {
    if (seen.has(node)) return;
    seen.add(node);
    const follow = (child: ts.Node) => renderedValues(child, label, kind, seen);
    if (ts.isStringLiteralLike(node) || ts.isNumericLiteral(node)) {
      add(node.text, label, kind);
    } else if (ts.isAsExpression(node) || ts.isParenthesizedExpression(node)) {
      follow(node.expression);
    } else if (ts.isConditionalExpression(node)) {
      follow(node.whenTrue);
      follow(node.whenFalse);
    } else if (
      ts.isBinaryExpression(node) &&
      [ts.SyntaxKind.QuestionQuestionToken, ts.SyntaxKind.BarBarToken].includes(
        node.operatorToken.kind,
      )
    ) {
      follow(node.left);
      follow(node.right);
    } else if (ts.isArrayLiteralExpression(node)) {
      node.elements.forEach(follow);
    } else if (ts.isObjectLiteralExpression(node)) {
      for (const property of node.properties)
        if (ts.isPropertyAssignment(property)) follow(property.initializer);
    } else if (ts.isElementAccessExpression(node)) {
      follow(node.expression);
    } else if (
      ts.isPropertyAccessExpression(node) &&
      node.name.text === "length"
    ) {
      let symbol = checker.getSymbolAtLocation(node.expression);
      if (symbol?.flags && symbol.flags & ts.SymbolFlags.Alias)
        symbol = checker.getAliasedSymbol(symbol);
      for (const declaration of symbol?.declarations ?? []) {
        if (
          !ts.isVariableDeclaration(declaration) &&
          !ts.isPropertyAssignment(declaration)
        )
          continue;
        let value = declaration.initializer;
        while (
          value &&
          (ts.isAsExpression(value) || ts.isParenthesizedExpression(value))
        )
          value = value.expression;
        if (
          value &&
          ts.isArrayLiteralExpression(value) &&
          !value.elements.some(ts.isSpreadElement)
        )
          add(String(value.elements.length), "Statistic value");
      }
    } else if (ts.isIdentifier(node) || ts.isPropertyAccessExpression(node)) {
      let symbol = checker.getSymbolAtLocation(node);
      if (symbol?.flags && symbol.flags & ts.SymbolFlags.Alias)
        symbol = checker.getAliasedSymbol(symbol);
      for (const declaration of symbol?.declarations ?? [])
        if (
          (ts.isVariableDeclaration(declaration) ||
            ts.isPropertyAssignment(declaration)) &&
          declaration.initializer
        )
          follow(declaration.initializer);
    }
  }
  function visit(node: ts.Node) {
    if (
      ts.isTemplateExpression(node) &&
      ts.isPropertyAssignment(node.parent) &&
      node.parent.name.getText(source) === "href"
    ) {
      let destination = node.head.text;
      let resolved = true;
      for (const span of node.templateSpans) {
        const declaration = checker.getSymbolAtLocation(
          span.expression,
        )?.valueDeclaration;
        const value =
          declaration && ts.isVariableDeclaration(declaration)
            ? declaration.initializer
            : span.expression;
        if (!value || !ts.isStringLiteralLike(value)) {
          resolved = false;
          break;
        }
        destination += value.text + span.literal.text;
      }
      if (resolved) add(destination, "Link destination", "link");
    }
    if (
      ts.isPropertyAssignment(node) &&
      node.name.getText(source) === "value" &&
      ts.isNumericLiteral(node.initializer) &&
      ts.isObjectLiteralExpression(node.parent) &&
      node.parent.properties.some(
        (property) =>
          ts.isPropertyAssignment(property) &&
          ["caption", "label"].includes(property.name.getText(source)),
      )
    )
      add(node.initializer.text, "Statistic value");
    if (
      ts.isJsxElement(node) &&
      ["style", "script", "title"].includes(
        node.openingElement.tagName.getText(source),
      )
    )
      return;
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
      if (node.name.text === "metadata") return;
      const exported =
        ts.isVariableDeclarationList(node.parent) &&
        ts.isVariableStatement(node.parent.parent) &&
        node.parent.parent.modifiers?.some(
          (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
        );
      if (!exported && (countsFor(source).get(node.name.text) ?? 0) < 2) return;
    }
    if (ts.isJsxText(node)) {
      const value = decode(node.text);
      let parent: ts.Node = node.parent;
      if (
        ts.isJsxElement(parent) &&
        parent.openingElement.tagName.getText(source) === "CmsText"
      )
        parent = parent.parent;
      const tag = ts.isJsxElement(parent)
        ? parent.openingElement.tagName.getText(source)
        : "Text";
      add(
        value,
        /^h\d$/.test(tag) ? "Heading" : tag === "p" ? "Paragraph" : "Text",
      );
      const alreadyWrapped =
        ts.isJsxElement(node.parent) &&
        node.parent.openingElement.tagName.getText(source) === "CmsText";
      if (normalizeContent(value) && applyMigration && !alreadyWrapped) {
        edits.push({
          start: node.pos,
          end: node.end,
          value: `<CmsText>${node.getFullText(source)}</CmsText>`,
        });
        wrapped = true;
      }
    }
    if (
      ts.isJsxExpression(node) &&
      node.expression &&
      ts.isJsxElement(node.parent) &&
      node.parent.openingElement.tagName.getText(source) === "CmsText"
    )
      renderedValues(node.expression, "Text");
    if (
      ts.isJsxAttribute(node) &&
      node.name.getText(source) === "value" &&
      ts.isJsxSelfClosingElement(node.parent.parent) &&
      node.parent.parent.tagName.getText(source) === "AnimatedCounter" &&
      node.initializer &&
      ts.isJsxExpression(node.initializer) &&
      node.initializer.expression
    )
      renderedValues(node.initializer.expression, "Statistic value");
    if (
      ts.isJsxAttribute(node) &&
      ["src", "alt", "href"].includes(node.name.getText(source)) &&
      node.initializer &&
      ts.isJsxExpression(node.initializer) &&
      node.initializer.expression &&
      !ts.isTemplateExpression(node.initializer.expression)
    ) {
      const prop = node.name.getText(source);
      renderedValues(
        node.initializer.expression,
        prop,
        prop === "src" ? "image" : prop === "href" ? "link" : "text",
      );
    }
    if (
      ts.isJsxAttribute(node) &&
      node.name.getText(source) === "href" &&
      node.initializer &&
      ts.isJsxExpression(node.initializer) &&
      node.initializer.expression &&
      ts.isTemplateExpression(node.initializer.expression)
    ) {
      const prefix = node.initializer.expression.head.text;
      const slugs =
        prefix === "/applications/" &&
        filename.endsWith("/app/applications/[slug]/page.tsx")
          ? []
          : prefix === "/applications/" &&
              filename.includes("/components/sections/")
            ? applications.map((item) => item.slug)
            : (generatedRoutes[prefix] ?? []);
      for (const slug of slugs)
        add(`${prefix}${slug}`, "Link destination", "link");
    }
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      const parent = node.parent;
      if (ts.isJsxAttribute(parent)) {
        const prop = parent.name.getText(source);
        if (prop === "src") add(node.text, "Image", "image");
        if (prop === "alt") add(node.text, "Image description");
        if (prop === "href") add(node.text, "Link destination", "link");
      } else if (ts.isJsxExpression(parent) && ts.isJsxElement(parent.parent)) {
        if (node.text.trim()) add(node.text, "Text");
      } else {
        let property: ts.Node = parent;
        while (
          ts.isArrayLiteralExpression(property) ||
          ts.isAsExpression(property) ||
          ts.isParenthesizedExpression(property)
        )
          property = property.parent;
        const prop = ts.isPropertyAssignment(property)
          ? property.name.getText(source).replace(/["']/g, "")
          : ts.isVariableDeclaration(property)
            ? property.name.getText(source)
            : "";
        if (
          ts.isPropertyAssignment(parent) &&
          /\.(png|jpg|jpeg|webp|svg|gif)(\?.*)?$/i.test(node.text)
        )
          add(node.text, "Image", "image");
        else if (
          ts.isArrayLiteralExpression(parent) &&
          /\.(png|jpg|jpeg|webp|svg|gif)(\?.*)?$/i.test(node.text)
        )
          add(node.text, "Image", "image");
        else if (
          /^(image|mainImage|heroImage|url|src)$/i.test(prop) &&
          /\.(png|jpg|jpeg|webp|svg|gif)(\?.*)?$/i.test(node.text)
        )
          add(node.text, "Image", "image");
        else if (prop === "href") add(node.text, "Link destination", "link");
        else if (textProperties.test(prop)) add(node.text, prop);
        else if (
          ts.isArrayLiteralExpression(parent) &&
          parent.elements.every(
            (element) =>
              ts.isStringLiteral(element) || ts.isSpreadElement(element),
          )
        ) {
          let owner = parent.parent;
          while (
            ts.isAsExpression(owner) ||
            ts.isParenthesizedExpression(owner)
          )
            owner = owner.parent;
          // Inline display lists, such as contact guidance and client names.
          if (
            ts.isJsxExpression(owner) ||
            ts.isCallExpression(owner) ||
            ts.isPropertyAccessExpression(owner) ||
            (ts.isVariableDeclaration(owner) &&
              !/EASE/.test(owner.name.getText(source)))
          )
            add(node.text, "List item");
        }
      }
    }
    if (
      applyMigration &&
      ts.isJsxExpression(node) &&
      node.expression &&
      (ts.isJsxElement(node.parent) || ts.isJsxFragment(node.parent))
    ) {
      const parentTag = ts.isJsxElement(node.parent)
        ? node.parent.openingElement.tagName.getText(source)
        : "";
      const type = checker.getTypeAtLocation(node.expression);
      const parts = type.isUnion() ? type.types : [type];
      const isText = parts.every(
        (part) =>
          !!(
            part.flags &
            (ts.TypeFlags.StringLike |
              ts.TypeFlags.NumberLike |
              ts.TypeFlags.Undefined |
              ts.TypeFlags.Null)
          ),
      );
      if (
        isText &&
        parentTag !== "CmsText" &&
        !(ts.isStringLiteral(node.expression) && !node.expression.text.trim())
      ) {
        edits.push({
          start: node.getStart(source),
          end: node.end,
          value: `<CmsText>${node.getText(source)}</CmsText>`,
        });
        wrapped = true;
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(subtree ?? source);
  if (applyMigration) {
    let output = source.getFullText();
    for (const edit of edits.sort((a, b) => b.start - a.start))
      output =
        output.slice(0, edit.start) + edit.value + output.slice(edit.end);
    // Keep named next/image type imports while routing rendered images through the CMS.
    output = output.replace(
      /import Image(?:,\s*\{([^}]+)\})? from ["']next\/image["'];?/g,
      (_, types: string) =>
        `import { CmsImage as Image } from "@/components/cms/content";${types ? `\nimport {${types}} from "next/image";` : ""}`,
    );
    output = output.replace(
      /import Link from ["']next\/link["'];?/g,
      'import { CmsLink as Link } from "@/components/cms/content";',
    );
    if (/<a[\s>]/.test(output)) {
      output = output
        .replace(/<a(?=[\s>])/g, "<CmsAnchor")
        .replace(/<\/a>/g, "</CmsAnchor>");
      const at = output.match(/^["']use client["'];?\s*/)?.[0].length ?? 0;
      output =
        output.slice(0, at) +
        '\nimport { CmsAnchor } from "@/components/cms/content";\n' +
        output.slice(at);
    }
    if (
      wrapped &&
      !source.statements.some(
        (statement) =>
          ts.isImportDeclaration(statement) &&
          statement.importClause?.namedBindings &&
          ts.isNamedImports(statement.importClause.namedBindings) &&
          statement.importClause.namedBindings.elements.some(
            (element) => element.name.text === "CmsText",
          ),
      )
    ) {
      const at = output.match(/^["']use client["'];?\s*/)?.[0].length ?? 0;
      output =
        output.slice(0, at) +
        '\nimport { CmsText } from "@/components/cms/content";\n' +
        output.slice(at);
    }
    if (output !== source.getFullText()) fs.writeFileSync(filename, output);
  }
  return [...fields.values()];
}

function load(filename: string) {
  if (files.has(filename)) return;
  const source = program.getSourceFile(filename);
  if (
    !source ||
    /\/(lib|hooks|db|i18n|cms|admin|motion)\//.test(filename) ||
    filename.includes("/components/tools/")
  )
    return;
  const dependencies: string[] = [];
  files.set(filename, { fields: [], dependencies });
  for (const statement of source.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier)
    )
      continue;
    const name = statement.moduleSpecifier.text;
    if (!name.startsWith("@/") && !name.startsWith(".")) continue;
    const identifiers: string[] = [];
    if (statement.importClause?.name)
      identifiers.push(statement.importClause.name.text);
    const bindings = statement.importClause?.namedBindings;
    if (bindings && ts.isNamedImports(bindings))
      bindings.elements.forEach((element) =>
        identifiers.push(element.name.text),
      );
    if (
      identifiers.length &&
      !identifiers.some(
        (identifier) => (countsFor(source).get(identifier) ?? 0) > 1,
      )
    )
      continue;
    const base = name.startsWith("@/")
      ? path.join(root, "src", name.slice(2))
      : path.resolve(path.dirname(filename), name);
    const dep = [base + ".tsx", base + ".ts"].find((file) =>
      fs.existsSync(file),
    );
    if (dep) {
      dependencies.push(dep);
      load(dep);
    }
  }
  files.get(filename)!.fields = scan(
    filename,
    undefined,
    migrate && filename.endsWith(".tsx"),
  );
}

function collect(
  filename: string,
  excluded: string[] = [],
  seen = new Set<string>(),
): ContentField[] {
  if (
    seen.has(filename) ||
    excluded.some((suffix) => filename.endsWith(suffix))
  )
    return [];
  seen.add(filename);
  const file = files.get(filename);
  return file
    ? [
        ...file.fields,
        ...file.dependencies.flatMap((dep) => collect(dep, excluded, seen)),
      ]
    : [];
}
function siteFieldsUsedBy(
  filename: string,
  seen = new Set<string>(),
): ContentField[] {
  if (seen.has(filename)) return [];
  seen.add(filename);
  const source = program.getSourceFile(filename);
  const used = new Set<string>();
  function visit(node: ts.Node) {
    if (
      ts.isVariableDeclaration(node) &&
      node.name.getText(source) === "metadata"
    )
      return;
    if (
      ts.isPropertyAccessExpression(node) &&
      node.expression.getText(source) === "siteConfig"
    )
      used.add(node.name.text);
    ts.forEachChild(node, visit);
  }
  if (source) visit(source);
  const site = program.getSourceFile(path.join(root, "src/config/site.ts"))!;
  const fields: ContentField[] = [];
  function find(node: ts.Node) {
    if (
      ts.isVariableDeclaration(node) &&
      node.name.getText(site) === "siteConfig" &&
      node.initializer
    ) {
      const initializer = ts.isAsExpression(node.initializer)
        ? node.initializer.expression
        : node.initializer;
      if (ts.isObjectLiteralExpression(initializer))
        for (const property of initializer.properties)
          if (
            ts.isPropertyAssignment(property) &&
            used.has(property.name.getText(site))
          )
            fields.push(
              ...scan(site.fileName, property).map((field) => ({
                ...field,
                group: "Company & Product Details",
              })),
            );
    }
    ts.forEachChild(node, find);
  }
  find(site);
  return [
    ...fields,
    ...(files.get(filename)?.dependencies ?? [])
      .filter((dep) => !dep.endsWith("/config/site.ts"))
      .flatMap((dep) => siteFieldsUsedBy(dep, seen)),
  ];
}
const sharedFiles = [
  "src/components/layout/header.tsx",
  "src/components/layout/footer.tsx",
  "src/components/layout/mobile-nav.tsx",
  "src/components/layout/dealer-modal.tsx",
  "src/components/layout/enquiry-float.tsx",
];
sharedFiles.forEach((file) => load(path.join(root, file)));
const definitions = [
  [
    "home",
    "Home",
    "/",
    "Main pages",
    "Your first impression: hero, company story, products, calls to action and engineered industry cards.",
    "/home/hero.png",
  ],
  [
    "about",
    "About us",
    "/about",
    "Company",
    "Company story, milestones, facilities and engineering principles.",
    "/new/factory.png",
  ],
  [
    "products",
    "Products",
    "/products",
    "Main pages",
    "Product catalog introduction, categories and product cards.",
    "/products/5.png",
  ],
  [
    "industries",
    "Industries & applications",
    "/industries",
    "Main pages",
    "Industry solutions, application descriptions and supporting imagery.",
    "/banner/banner1.png",
  ],
  [
    "innovation",
    "Innovation & R&D",
    "/innovation",
    "Company",
    "Engineering pillars, research and technical innovations.",
    "/banner/r&d.png",
  ],
  [
    "sustainability",
    "Sustainability",
    "/sustainability",
    "Company",
    "Environmental commitments, practices and sustainability goals.",
    "/banner/banner1.png",
  ],
  [
    "csr",
    "Community & CSR",
    "/csr",
    "Company",
    "Community programs, social responsibility and company values.",
    "/new/factory.png",
  ],
  [
    "gallery",
    "Gallery",
    "/gallery",
    "Collections",
    "Gallery page introduction and featured imagery. Manage the photo collection separately.",
    "/new/factory.png",
  ],
  [
    "contact",
    "Contact",
    "/contact",
    "Main pages",
    "Contact introduction, office details and enquiry guidance.",
    "/banner/banner1.png",
  ],
  [
    "careers",
    "Careers",
    "/careers",
    "Collections",
    "Careers page introduction and recruitment calls to action.",
    "/new/factory.png",
  ],
  [
    "blog",
    "Blog & insights",
    "/blog",
    "Collections",
    "Editorial page headings and the introduction to your insights.",
    "/home/hero.png",
  ],
  [
    "case-studies",
    "Case studies",
    "/case-studies",
    "Collections",
    "Case study page introduction and consultation calls to action.",
    "/product/IMG_1156.png",
  ],
  [
    "tools",
    "Engineering tools",
    "/tools",
    "Main pages",
    "Calculator page headings, introduction and explanatory copy.",
    "/products/5.png",
  ],
];
const collections: Record<string, { title: string; href: string }> = {
  gallery: { title: "Manage gallery photos", href: "/admin/gallery" },
  blog: { title: "Manage blog articles", href: "/admin/blogs" },
  careers: { title: "Manage job openings", href: "/admin/jobs" },
  "case-studies": { title: "Manage case studies", href: "/admin/case-studies" },
};
const pages: WebsitePage[] = definitions.map(
  ([id, title, url, category, description, image]) => {
    const filename = path.join(
      root,
      "src/app",
      url === "/" ? "page.tsx" : `${url.slice(1)}/page.tsx`,
    );
    load(filename);
    return {
      id,
      title,
      path: url,
      category,
      description,
      image,
      fields: [
        ...collect(filename, [
          "/config/site.ts",
          "/config/blogs.ts",
          "/config/jobs.ts",
          "/config/case-studies.ts",
        ]).filter((field) => id !== "gallery" || field.group !== "Gallery"),
        ...siteFieldsUsedBy(filename),
        ...(id === "gallery"
          ? galleryCategories.map((category) => ({
              key: contentKey(category.label),
              label: `${category.label} filter`,
              group: "Gallery filters",
              kind: "text" as const,
              defaultValue: category.label,
            }))
          : []),
        ...(id === "contact"
          ? [
              {
                key: contentKey(`mailto:${siteConfig.email}`, "link"),
                label: "Email destination",
                group: "Contact",
                kind: "link" as const,
                defaultValue: `mailto:${siteConfig.email}`,
              },
              {
                key: contentKey(
                  `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`,
                  "link",
                ),
                label: "Phone destination",
                group: "Contact",
                kind: "link" as const,
                defaultValue: `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`,
              },
            ]
          : []),
      ],
      collection: collections[id],
    };
  },
);

for (const [configName, template, category] of [
  ["products", "products", "Product pages"],
  ["applications", "applications", "Application pages"],
]) {
  const pageFile = path.join(root, `src/app/${template}/[slug]/page.tsx`);
  load(pageFile);
  const items =
    configName === "products"
      ? detailedProducts
      : [
          ...new Set([
            ...applications.map((application) => application.slug),
            ...getAllSubApplicationSlugs(),
          ]),
        ]
          .map((slug) => getApplicationBySlug(slug))
          .filter((item) => !!item);
  for (const item of items) {
    const fields: ContentField[] = [];
    function flatten(value: unknown, label = "", parent = "") {
      if (typeof value === "string") {
        const prop = label.replace(/ \d+$/, "");
        if (["slug", "icon", "id", "objectPosition"].includes(prop)) return;
        const kind: ContentKind = /image|^url$/i.test(prop)
          ? "image"
          : prop === "href"
            ? "link"
            : "text";
        fields.push({
          key: contentKey(value, kind),
          label: readable(`${parent} ${label}`.trim()),
          kind,
          group: `${readable(configName === "products" ? "product" : "application")} Details`,
          defaultValue: normalizeContent(value),
        });
      } else if (Array.isArray(value))
        value.forEach((entry, index) =>
          flatten(entry, `${label} ${index + 1}`, parent),
        );
      else if (value && typeof value === "object")
        Object.entries(value).forEach(([key, entry]) =>
          flatten(entry, key, label),
        );
    }
    flatten(item);
    if (configName === "products")
      for (const related of getRelatedProducts(item.slug, 3)) {
        for (const key of ["title", "subtitle", "category"] as const)
          flatten(related[key], key, "Related equipment");
        flatten(related.mainImage, "mainImage", "Related equipment");
      }
    else {
      // These four related cards are rendered independently of the current
      // application's details, including on generated sub-application pages.
      for (const related of applications
        .filter((entry) => entry.slug !== item.slug)
        .slice(0, 4)) {
        flatten(related.title, "title", "Related applications");
        flatten(related.category, "category", "Related applications");
        flatten(
          `/applications/${related.slug}`,
          "href",
          "Related applications",
        );
      }
    }
    pages.push({
      id: `${template}-${item.slug}`,
      title: item.title,
      path: `/${template}/${item.slug}`,
      category,
      description: `Manage the content and imagery for ${item.title}.`,
      image:
        "mainImage" in item
          ? item.mainImage
          : item.heroImage || "/banner/banner1.png",
      fields: [
        ...collect(pageFile, ["/config/site.ts", `/config/${configName}.ts`]),
        ...fields,
      ],
    });
  }
}
pages.push({
  id: "shared",
  title: "Header, footer & site details",
  path: "*",
  category: "Site settings",
  description:
    "Navigation labels, company details and shared content across the website.",
  image: "/dashlogo.png",
  fields: sharedFiles
    .flatMap((file) => collect(path.join(root, file)))
    .map((field) =>
      field.kind === "text" && field.key === contentKey(siteConfig.phone)
        ? { ...field, label: "Footer phone number", group: "Footer" }
        : field,
    )
    .concat({
      key: contentKey("site-whatsapp-phone", "text"),
      label: "WhatsApp contact number (include country code)",
      group: "Contact",
      kind: "text",
      defaultValue: "",
    }),
});
for (const page of pages) {
  page.fields = withProductFields(page, detailedProducts).fields;
  if (page.id === "home") {
    page.fields = page.fields.filter(
      (field) =>
        !(
          field.kind === "link" && field.defaultValue.startsWith("/industries/")
        ),
    );
    page.fields.push(
      ...industries.map((industry) => {
        const href = getIndustryApplicationHref(industry);
        return {
          key: contentKey(href, "link"),
          label: `${industry.title} application link`,
          group: "Applications Tabs",
          kind: "link" as const,
          defaultValue: href,
        };
      }),
    );
  }
  page.fields = [
    ...new Map(page.fields.map((field) => [field.key, field])).values(),
  ];
  if (page.id === "home") {
    const order = [
      "Hero",
      "Applications",
      "About",
      "Industry Cards",
      "Legacy",
      "Products",
      "Case Studies",
      "Client",
      "Cta",
    ];
    page.fields.sort(
      (a, b) =>
        (order.includes(a.group) ? order.indexOf(a.group) : 99) -
        (order.includes(b.group) ? order.indexOf(b.group) : 99),
    );
  }
}
fs.mkdirSync(path.join(root, "src/config/cms"), { recursive: true });
fs.writeFileSync(
  path.join(root, "src/config/cms/pages.json"),
  JSON.stringify(pages, null, 2) + "\n",
);
console.log(
  `Cataloged ${pages.length} pages with ${pages.reduce((sum, page) => sum + page.fields.length, 0)} editable fields.`,
);
