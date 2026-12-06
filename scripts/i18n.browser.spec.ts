import { test, expect } from "@playwright/test";
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { load } from "cheerio";
import { siteLanguages } from "../src/lib/language";
import { normalizeTranslationText } from "../src/lib/translation";

let fixture: string;
test.beforeAll(async () => {
  const bundle = await build({
    stdin: {
      resolveDir: process.cwd(),
      loader: "tsx",
      contents: `
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client';
      import {SiteTranslator} from './src/components/layout/site-translator';
      import {setSiteLanguage} from './src/lib/language';
      import {createSiteTranslator} from './src/lib/translation-dom';
      import {createTranslationLookup,isTranslatableText,normalizeTranslationText} from './src/lib/translation';
      import {loadTranslationDictionary} from './src/i18n/dictionaries';
      function App(){const[open,setOpen]=useState(false);const[value,setValue]=useState('');const[count,setCount]=useState(0);
        return <><SiteTranslator/><h1>Psychrometric{" "}<span>Calculator</span></h1>
        <h2>Engineered for <strong>decades</strong>, not just dispatch.</h2>
        <p id="multiline">Choose a moisture challenge to see\n the industries it affects.</p>
        <input id="name" placeholder="Name" aria-label="Name" value={value} onChange={e=>setValue(e.target.value)}/>
        <select id="topic"><option value="quote">Request a Quote</option><option>Technical / Engineering Question</option></select>
        <button id="more" onClick={()=>setOpen(!open)}>Explore</button>
        {open&&<div id="new"><h3>Relative Humidity</h3><input placeholder="Company"/><p>Resend in 37s</p></div>}
        <button id="count" onClick={()=>setCount(count+1)}>{count}</button>
        <p id="protected" translate="no">Request a Quote</p>
        <p id="editor" contentEditable="plaintext-only" suppressContentEditableWarning>Request a Quote</p>
        <a id="product" href="/products/desiccant-rotor">Desiccant Rotor</a>
        <div translate="no"><button id="fr" onClick={()=>setSiteLanguage('fr')}>French</button><button id="en" onClick={()=>setSiteLanguage('en')}>English</button></div></>;
      }
      window.createTestTranslator=createSiteTranslator;
      window.auditPublicPage=async(markup,codes)=>{
        await window.setSiteTranslation('en'); document.body.innerHTML=markup;
        const records=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
        while(walker.nextNode()){const node=walker.currentNode;if(isTranslatableText(node.data)&&!node.parentElement?.closest("[translate='no'],[data-no-translate],[contenteditable]:not([contenteditable='false']),script,style,noscript,code,pre"))records.push({node,source:node.data});}
        const failures=[];
        for(const code of codes){
          const dictionary=await loadTranslationDictionary(code);const lookup=createTranslationLookup(dictionary);
          await window.setSiteTranslation(code);
          for(const{node,source}of records){const target=lookup.resolve(source);if(target!==undefined&&normalizeTranslationText(target)!==normalizeTranslationText(source)&&node.data===source)failures.push({code,source});}
          await window.setSiteTranslation('en');
          for(const{node,source}of records)if(node.data!==source)failures.push({code,source,error:'English source was not restored'});
        }
        return failures;
      };
      createRoot(document.getElementById('root')).render(<App/>);
    `,
    },
    bundle: true,
    write: false,
    format: "iife",
    platform: "browser",
    define: { "process.env.NODE_ENV": '"production"', "process.env": "{}" },
  });
  fixture = bundle.outputFiles[0].text;
});

test.beforeEach(async ({ page }) => {
  await page.route("https://i18n.test/**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<!doctype html><html lang="en"><head><title>Psychrometric Calculator | Casilica</title></head><body><div id="root"></div></body></html>',
    }),
  );
  await page.goto("https://i18n.test/");
  await page.addScriptTag({ content: fixture });
  await page.waitForFunction(
    () => typeof window.setSiteTranslation === "function",
  );
});

test("all nine languages translate headings, forms, and new content, and restore English", async ({
  page,
}) => {
  await page.locator("#name").fill("Client typed this English name");
  const original = await page.locator("h1").textContent();
  for (const language of siteLanguages.filter(
    (language) => language.code !== "en",
  )) {
    const dictionary = JSON.parse(
      fs.readFileSync(
        `src/i18n/messages/complete.${language.code}.json`,
        "utf8",
      ),
    );
    await page.evaluate(
      async (code) => window.setSiteTranslation!(code),
      language.code,
    );
    await expect(page.locator("html")).toHaveAttribute("lang", language.code);
    const heading = (await page.locator("h1").textContent())!;
    expect(normalizeTranslationText(heading)).toBe(
      dictionary["Psychrometric Calculator"],
    );
    await expect(page.locator("#name")).toHaveAttribute(
      "placeholder",
      dictionary.Name,
    );
    await expect(page.locator("#name")).toHaveValue(
      "Client typed this English name",
    );
    await expect(page.locator("#topic option[value='quote']")).toHaveText(
      dictionary["Request a Quote"],
    );
    await expect(page.locator("#topic")).toHaveValue("quote");
    await expect(page.locator("#topic option").nth(1)).toHaveAttribute(
      "value",
      "Technical / Engineering Question",
    );
    await page.locator("#more").click();
    await expect(page.locator("#new h3")).toHaveText(
      dictionary["Relative Humidity"],
    );
    await expect(page.locator("#new input")).toHaveAttribute(
      "placeholder",
      dictionary.Company,
    );
    await expect(page.locator("#new p")).not.toHaveText("Resend in 37s");
    await page.locator("#more").click();
    await expect(page.locator("#product")).toHaveAttribute(
      "href",
      "/products/desiccant-rotor",
    );
    await expect(page.locator("#protected")).toHaveText("Request a Quote");
    await expect(page.locator("#editor")).toHaveText("Request a Quote");
    await expect(page.locator("html")).toHaveAttribute(
      "dir",
      language.code === "ar" ? "rtl" : "ltr",
    );
  }
  await page.evaluate(async () => window.setSiteTranslation!("en"));
  await expect(page.locator("h1")).toHaveText(original!);
  await expect(page.locator("#name")).toHaveAttribute("placeholder", "Name");
  await expect(page.locator("#topic option[value='quote']")).toHaveText(
    "Request a Quote",
  );
});

test("React interaction and rapid language changes preserve text sources and the latest choice", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.evaluate(async () => {
    await Promise.all([
      window.setSiteTranslation!("fr"),
      window.setSiteTranslation!("ja"),
      window.setSiteTranslation!("ar"),
    ]);
  });
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await page.locator("#name").fill("A different user value");
  await page.locator("#count").click();
  await page.locator("#count").click();
  await expect(page.locator("#count")).toHaveText("2");
  await page.locator("#fr").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await page.locator("#en").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toHaveText("Psychrometric Calculator");
  await expect(page.locator("#name")).toHaveValue("A different user value");
  await expect(page.locator("#count")).toHaveText("2");
  expect(errors).toEqual([]);
});

test("changed CMS copy and new route content translate from their new English source", async ({
  page,
}) => {
  const dictionary = JSON.parse(
    fs.readFileSync("src/i18n/messages/complete.fr.json", "utf8"),
  );
  await page.evaluate(async () => window.setSiteTranslation!("fr"));
  await page.evaluate(() => {
    const paragraph = document.querySelector("#multiline")!;
    paragraph.replaceChildren(document.createTextNode("Relative Humidity"));
    const image = document.createElement("img");
    image.id = "late-image";
    image.alt = "Desiccant Rotor";
    paragraph.after(image);
  });
  await expect(page.locator("#multiline")).toHaveText(
    dictionary["Relative Humidity"],
  );
  await expect(page.locator("#late-image")).toHaveAttribute(
    "alt",
    dictionary["Desiccant Rotor"],
  );
  await page.evaluate(async () => window.setSiteTranslation!("en"));
  await expect(page.locator("#multiline")).toHaveText("Relative Humidity");
  await expect(page.locator("#late-image")).toHaveAttribute(
    "alt",
    "Desiccant Rotor",
  );
});

test("new inline heading fragments translate as a complete sentence without extra spaces", async ({
  page,
}) => {
  const dictionary = JSON.parse(
    fs.readFileSync("src/i18n/messages/complete.zh-CN.json", "utf8"),
  );
  await page.evaluate(async () => window.setSiteTranslation!("zh-CN"));
  await page.evaluate(() => {
    const heading = document.querySelector("h2")!;
    heading.replaceChildren();
    for (const part of ["Psychrometric", " ", "Calculator"]) {
      const span = document.createElement("span");
      span.textContent = part;
      heading.append(span);
    }
  });
  await expect(page.locator("h2")).toHaveText(
    dictionary["Psychrometric Calculator"],
  );
  await page.evaluate(async () => window.setSiteTranslation!("en"));
  await expect(page.locator("h2")).toHaveText("Psychrometric Calculator");
});

test("React streaming comment updates leave translation active", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.evaluate(async () => window.setSiteTranslation!("zh-CN"));
  await page.evaluate(async () => {
    const comment = document.createComment("stream pending");
    document.body.append(comment);
    await new Promise((resolve) => setTimeout(resolve, 0));
    comment.data = "stream complete";
    const paragraph = document.createElement("p");
    paragraph.id = "streamed-copy";
    paragraph.textContent = "Relative Humidity";
    document.body.append(paragraph);
  });
  const dictionary = JSON.parse(
    fs.readFileSync("src/i18n/messages/complete.zh-CN.json", "utf8"),
  );
  await expect(page.locator("#streamed-copy")).toHaveText(
    dictionary["Relative Humidity"],
  );
  expect(errors).toEqual([]);
});

test("CMS preview stays in the original language even when visitors selected another language", async ({
  page,
}) => {
  await page.evaluate(() => {
    localStorage.setItem("casilica-language", "fr");
    const iframe = document.createElement("iframe");
    iframe.id = "cms";
    iframe.src = "https://i18n.test/?cms-preview=1";
    document.body.append(iframe);
  });
  await expect(page.locator("#cms")).toBeAttached();
  const frame = await page.locator("#cms").contentFrame();
  await frame.locator("#root").waitFor({ state: "attached" });
  const actualFrame = page
    .frames()
    .find((candidate) => candidate.url().includes("cms-preview"))!;
  await actualFrame.addScriptTag({ content: fixture });
  await expect(frame.locator("h1")).toHaveText("Psychrometric Calculator");
  await actualFrame.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  expect(
    await actualFrame.evaluate(() => typeof window.setSiteTranslation),
  ).toBe("undefined");
});

test("all audited public page DOM text translates and round-trips in every language", async ({
  page,
}, testInfo) => {
  const cache = process.env.I18N_AUDIT_CACHE_DIR;
  test.skip(
    !cache,
    "Set I18N_AUDIT_CACHE_DIR after the live content crawl to verify every captured page.",
  );
  test.setTimeout(180000);
  await page.route("**/*", (route) => route.abort());
  const codes = siteLanguages
    .filter((language) => language.code !== "en")
    .map((language) => language.code);
  const results: { route: string; failures: unknown[] }[] = [];
  for (const filename of fs
    .readdirSync(cache!)
    .filter((name) => name.endsWith(".html"))) {
    const $ = load(fs.readFileSync(path.join(cache!, filename), "utf8"));
    $("script,style,noscript,iframe,video,link").remove();
    $("img,source").removeAttr("src").removeAttr("srcset");
    const failures = await page.evaluate(
      async ({ markup, codes }) => {
        const audit = (
          window as unknown as {
            auditPublicPage: (
              markup: string,
              codes: string[],
            ) => Promise<unknown[]>;
          }
        ).auditPublicPage;
        return audit(markup, codes);
      },
      { markup: $("body").html() ?? "", codes },
    );
    results.push({
      route: decodeURIComponent(filename.slice(0, -5)),
      failures,
    });
    if (results.length % 20 === 0)
      console.log(
        `Verified ${results.length} captured pages in all nine languages.`,
      );
  }
  fs.writeFileSync(
    testInfo.outputPath("page-audit.json"),
    JSON.stringify(results, null, 2),
  );
  expect(results.length).toBeGreaterThanOrEqual(118);
  const failures = results.filter((result) => result.failures.length);
  expect(failures.slice(0, 10)).toEqual([]);
});
