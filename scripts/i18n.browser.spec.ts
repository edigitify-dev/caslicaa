import { test, expect } from "@playwright/test";
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { load } from "cheerio";
import { siteLanguages } from "../src/lib/language";
import {
  createTranslationLookup,
  normalizeTranslationText,
} from "../src/lib/translation";

let fixture: string;
let careersFixture: string;
test.beforeAll(async () => {
  const bundle = await build({
    stdin: {
      resolveDir: process.cwd(),
      loader: "tsx",
      contents: `
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client';
      import {SiteTranslator} from './src/components/layout/site-translator';
      import {LanguageSwitcher} from './src/components/layout/language-switcher';
      import {setSiteLanguage} from './src/lib/language';
      import {createSiteTranslator} from './src/lib/translation-dom';
      import {createTranslationLookup,isTranslatableText,normalizeTranslationText} from './src/lib/translation';
      import {loadTranslationDictionary} from './src/i18n/dictionaries';
      function App(){const[open,setOpen]=useState(false);const[value,setValue]=useState('');const[count,setCount]=useState(0);
        return <><SiteTranslator/><LanguageSwitcher/><h1>Psychrometric{" "}<span>Calculator</span></h1>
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
  const careersBundle = await build({
    stdin: {
      resolveDir: process.cwd(),
      loader: "tsx",
      contents: `
        import React from 'react'; import {createRoot} from 'react-dom/client';
        import {SiteTranslator} from './src/components/layout/site-translator';
        import {JobOpenings} from './src/components/careers/job-openings';
        import {ApplicationForm} from './src/components/careers/application-form';
        import {ApplicationProcess} from './src/components/careers/application-process';
        import {jobOpenings} from './src/config/jobs';
        createRoot(document.getElementById('root')).render(<>
          <SiteTranslator/>
          <JobOpenings jobs={jobOpenings}/>
          <ApplicationProcess/>
          <section id="apply"><ApplicationForm jobSlug={jobOpenings[0].slug} jobTitle={jobOpenings[0].title}/></section>
        </>);
      `,
    },
    bundle: true,
    write: false,
    format: "iife",
    platform: "browser",
    define: { "process.env.NODE_ENV": '"production"', "process.env": "{}" },
  });
  careersFixture = careersBundle.outputFiles[0].text;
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

for (const { code } of siteLanguages.filter(({ code }) => code !== "en")) {
  test(`${code}: careers controls, hiring steps and application states translate completely`, async ({
    page,
  }) => {
    await page.goto("https://i18n.test/careers");
    await page.addScriptTag({ content: careersFixture });
    await page.waitForFunction(
      () => typeof window.setSiteTranslation === "function",
    );
    const dictionary = JSON.parse(
      fs.readFileSync(`src/i18n/messages/complete.${code}.json`, "utf8"),
    );
    const lookup = createTranslationLookup(dictionary);
    const checks: [string, string, string?][] = [
      ["#open-positions-heading", "Open opportunities."],
      ["label[for='job-search']", "Search openings"],
      ["#job-search", "Job title, keyword or skill", "placeholder"],
      ["label[for='job-department']", "Department"],
      ["#job-department option[value='']", "All departments"],
      ["label[for='job-location']", "Location"],
      ["#job-location option[value='']", "All locations"],
      [
        "#open-positions li:first-child a:nth-child(1)",
        "Design & R&D Engineer",
      ],
      [
        "#open-positions li:first-child div:last-child a:first-child",
        "View role",
      ],
      ["#open-positions li:first-child a[href$='#apply']", "Apply now"],
      ["#hiring-process-heading", "A straightforward way to apply."],
      ["#hiring-process-heading + ol li:nth-child(1) h3", "Find your fit"],
      [
        "#hiring-process-heading + ol li:nth-child(1) p",
        "Explore our openings and read the responsibilities and experience for each role.",
      ],
      ["#hiring-process-heading + ol li:nth-child(2) h3", "Introduce yourself"],
      [
        "#hiring-process-heading + ol li:nth-child(2) p",
        "Share your contact details and CV. Add a short note if there is more you would like us to know.",
      ],
      [
        "#hiring-process-heading + ol li:nth-child(3) h3",
        "Let’s start a conversation",
      ],
      [
        "#hiring-process-heading + ol li:nth-child(3) p",
        "Our HR team reviews your application and gets in touch if your experience fits the role.",
      ],
      ["label[for='app-name']", "Full name"],
      ["label[for='app-email']", "Email address"],
      ["label[for='app-phone']", "Phone number"],
      ["label[for='app-resume']", "Resume / CV"],
      ["#resume-help", "PDF, DOC or DOCX · Maximum 5MB"],
      [
        "#app-message",
        "Relevant experience, what interests you, or a portfolio link…",
        "placeholder",
      ],
      ["#apply button[type='submit']", "Send application"],
    ];
    await page.locator("#app-name").fill("Asha Rao");
    await page.locator("#app-email").fill("asha@example.com");
    await page.locator("#app-phone").fill("9876543210");
    await page.evaluate(
      async (language) => window.setSiteTranslation!(language),
      code,
    );
    for (const [selector, source, attribute] of checks) {
      expect(
        dictionary[normalizeTranslationText(source)],
        `${code}: exact translation for ${source}`,
      ).toBeDefined();
      if (attribute)
        await expect(page.locator(selector)).toHaveAttribute(
          attribute,
          lookup.translate(source),
        );
      else
        await expect(page.locator(selector)).toHaveText(
          lookup.translate(source),
        );
    }
    await expect(page.locator("label[for='app-email']")).toHaveCount(1);
    await expect(page.locator("label[for='app-phone']")).toHaveCount(1);
    await expect(page.locator("#app-name")).toHaveValue("Asha Rao");
    await expect(page.locator("#app-email")).toHaveValue("asha@example.com");
    await expect(page.locator("#app-phone")).toHaveValue("9876543210");
    await page
      .locator("#job-department")
      .selectOption("Manufacturing & Assembly");
    await expect(page.locator("#job-department")).toHaveValue(
      "Manufacturing & Assembly",
    );
    await expect(page.locator("#open-positions [role='status']")).toHaveText(
      lookup.translate("1 opening matching your search"),
    );
    await page.locator("#open-positions button").first().click();
    await expect(page.locator("#open-positions [role='status']")).toHaveText(
      lookup.translate("4 openings available"),
    );
    const file = page.locator("#app-resume");
    await file.setInputFiles({
      name: "invalid.exe",
      mimeType: "application/octet-stream",
      buffer: Buffer.from("invalid"),
    });
    await expect(page.locator("#resume-error")).toHaveText(
      lookup.translate("Please choose a PDF or Word document (.doc or .docx)."),
    );
    await file.setInputFiles({
      name: "Asha-CV.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("%PDF-1.4 Test CV"),
    });
    await expect(page.locator("#apply p[translate='no']")).toHaveText(
      "Asha-CV.pdf",
    );
    await expect(page.locator("#apply [role='status']").first()).toContainText(
      lookup.translate("1 KB · Ready to send"),
    );
    let requests = 0;
    let release: () => void = () => {};
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });
    const deliveryError =
      "We could not send your application. Please try again or email hr@casilica.com.";
    await page.route("**/api/applications", async (route) => {
      requests++;
      const submitted = route.request().postDataBuffer()!.toString();
      for (const value of [
        "Asha Rao",
        "asha@example.com",
        "9876543210",
        "Asha-CV.pdf",
        "design-rd-engineer",
      ])
        expect(submitted).toContain(value);
      if (requests === 1)
        return route.fulfill({ status: 503, json: { error: deliveryError } });
      await pending;
      return route.fulfill({ status: 200, json: { ok: true } });
    });
    await page.locator("#apply button[type='submit']").click();
    await expect(page.locator("#apply [role='alert']")).toHaveText(
      lookup.translate(deliveryError),
    );
    await page.locator("#apply button[type='submit']").click();
    await expect(page.locator("#apply button[type='submit']")).toHaveText(
      lookup.translate("Sending application…"),
    );
    release();
    await expect(page.locator("#apply h3")).toHaveText(
      lookup.translate("Application received"),
    );
    const confirmation =
      "Thank you, Asha Rao. Your application for Design & R&D Engineer has been sent to our HR team with your CV.";
    const followUp =
      "We’ll get in touch at asha@example.com if your experience fits the role.";
    await expect(page.locator("#apply p").nth(0)).toHaveText(
      lookup.translate(confirmation),
    );
    await expect(page.locator("#apply p").nth(1)).toHaveText(
      lookup.translate(followUp),
    );
    await page.evaluate(async () => window.setSiteTranslation!("en"));
    await expect(page.locator("#open-positions-heading")).toHaveText(
      "Open opportunities.",
    );
    await expect(page.locator("#apply p").nth(0)).toHaveText(confirmation);
    await expect(page.locator("#apply p").nth(1)).toHaveText(followUp);
  });
}

test("new visits ignore old Arabic preferences and use English with left-to-right layout", async ({
  page,
}) => {
  await page.evaluate(() => localStorage.setItem("casilica-language", "ar"));
  await page.reload();
  await page.addScriptTag({ content: fixture });
  await page.waitForFunction(
    () => typeof window.setSiteTranslation === "function",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await expect(page.locator("h1")).toHaveText("Psychrometric Calculator");
  await expect(
    page.getByRole("button", {
      name: "Choose language, current language: English",
    }),
  ).toBeVisible();
});

test("explicit language choices survive reloads in the same tab, and new visits start in English", async ({
  page,
  context,
}) => {
  await page.locator("#fr").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  expect(
    await page.evaluate(() => sessionStorage.getItem("casilica-language")),
  ).toBe("fr");
  expect(
    await page.evaluate(() => localStorage.getItem("casilica-language")),
  ).toBeNull();
  await page.reload();
  await page.addScriptTag({ content: fixture });
  await page.waitForFunction(
    () => typeof window.setSiteTranslation === "function",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  const other = await context.newPage();
  try {
    await other.route("https://i18n.test/**", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: '<!doctype html><html lang="en"><body><div id="root"></div></body></html>',
      }),
    );
    await other.goto("https://i18n.test/");
    await other.addScriptTag({ content: fixture });
    await other.waitForFunction(
      () => typeof window.setSiteTranslation === "function",
    );
    await expect(other.locator("html")).toHaveAttribute("lang", "en");
    await expect(other.locator("html")).toHaveAttribute("dir", "ltr");
  } finally {
    await other.close();
  }
  await page.locator("#en").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(
    await page.evaluate(() => sessionStorage.getItem("casilica-language")),
  ).toBeNull();
});

test("blocked browser storage still allows explicit language changes", async ({
  page,
}) => {
  await page.evaluate(() => {
    for (const key of ["sessionStorage", "localStorage"])
      Object.defineProperty(window, key, {
        configurable: true,
        get() {
          throw new Error("Storage blocked");
        },
      });
  });
  await page.locator("#fr").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(
    page.getByRole("button", {
      name: /Choose language, current language: Français/,
    }),
  ).toBeVisible();
  await page.locator("#en").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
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

test("uppercase headings, labels, attributes, and dynamic copy translate in every language", async ({
  page,
}) => {
  await page.evaluate(() => {
    const section = document.createElement("section");
    section.id = "uppercase";
    section.innerHTML = `
      <h2>PSYCHROMETRIC <span>CALCULATOR</span></h2>
      <a href="/about">ABOUT US</a>
      <button>REQUEST A QUOTE</button>
      <p>RESEND IN 37S</p>
      <span style="text-transform:uppercase">About Us</span>
      <input value="CLIENT ENTERED UPPERCASE" placeholder="COMPANY" aria-label="FULL NAME" title="DESICCANT ROTOR">
      <select><option value="quote">REQUEST A QUOTE</option></select>`;
    document.body.append(section);
  });
  const section = page.locator("#uppercase");
  for (const language of siteLanguages.filter((item) => item.code !== "en")) {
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
    await expect(section.locator("h2")).toHaveText(
      dictionary["Psychrometric Calculator"],
    );
    await expect(section.locator("a")).toHaveText(dictionary["About Us"]);
    await expect(section.locator("a")).toHaveAttribute("href", "/about");
    await expect(section.locator("button")).toHaveText(
      dictionary["Request a Quote"],
    );
    await expect(section.locator("p")).toHaveText(
      dictionary["Resend in {{0}}s"].replace("{{0}}", "37"),
    );
    await expect(section.locator("[style]")).toHaveText(dictionary["About Us"]);
    await expect(section.locator("input")).toHaveAttribute(
      "placeholder",
      dictionary.Company,
    );
    await expect(section.locator("input")).toHaveAttribute(
      "aria-label",
      dictionary["Full Name"],
    );
    await expect(section.locator("input")).toHaveAttribute(
      "title",
      dictionary["Desiccant Rotor"],
    );
    await expect(section.locator("input")).toHaveValue(
      "CLIENT ENTERED UPPERCASE",
    );
    await expect(section.locator("option")).toHaveText(
      dictionary["Request a Quote"],
    );
    await expect(section.locator("select")).toHaveValue("quote");
  }
  await page.evaluate(async () => window.setSiteTranslation!("en"));
  await expect(section.locator("h2")).toHaveText("PSYCHROMETRIC CALCULATOR");
  await expect(section.locator("a")).toHaveText("ABOUT US");
  await expect(section.locator("button")).toHaveText("REQUEST A QUOTE");
  await expect(section.locator("p")).toHaveText("RESEND IN 37S");
  await expect(section.locator("input")).toHaveAttribute(
    "placeholder",
    "COMPANY",
  );
});

test("navbar abbreviations and footer locations translate and restore in every language", async ({
  page,
}) => {
  await page.evaluate(() => {
    const nav = document.createElement("nav");
    nav.innerHTML = '<a id="research" href="/innovation" title="R&D">R&D</a>';
    const footer = document.createElement("footer");
    footer.innerHTML =
      '<address>Delhi NCR, India</address><span id="region">NCR</span>';
    document.body.append(nav, footer);
  });
  for (const { code } of siteLanguages.filter(({ code }) => code !== "en")) {
    const dictionary = JSON.parse(
      fs.readFileSync(`src/i18n/messages/complete.${code}.json`, "utf8"),
    );
    await page.evaluate(async (code) => window.setSiteTranslation!(code), code);
    await expect(page.locator("#research")).toHaveText(dictionary["R&D"]);
    await expect(page.locator("#research")).toHaveAttribute(
      "title",
      dictionary["R&D"],
    );
    await expect(page.locator("#research")).toHaveAttribute(
      "href",
      "/innovation",
    );
    await expect(page.locator("footer address")).toHaveText(
      dictionary["Delhi NCR, India"],
    );
    await expect(page.locator("#region")).toHaveText(dictionary.NCR);
    await page.evaluate(async () => window.setSiteTranslation!("en"));
    await expect(page.locator("#research")).toHaveText("R&D");
    await expect(page.locator("#research")).toHaveAttribute("title", "R&D");
    await expect(page.locator("footer address")).toHaveText("Delhi NCR, India");
    await expect(page.locator("#region")).toHaveText("NCR");
  }
});

test("innovation headings, abbreviations and expanded notes translate in every language", async ({
  page,
}) => {
  const sources = [
    "MOF",
    "(MOF)",
    "（MOF）",
    "R80 Metal-Organic Framework (MOF) Rotor",
    "R80 MOF rotor",
    "COP elevated to > 4.2 in combined drying & reactivation",
    "Stepless PID Control",
    "Pharma FBD",
    "Integrated dual-wheel dehumidification with high-efficiency EC fan matrices.",
    "PID loop integrated directly with dew point sensor feedback to prevent over-heating.",
  ];
  await page.evaluate((sources) => {
    const section = document.createElement("section");
    section.id = "innovation";
    for (const [index, source] of sources.entries()) {
      const node = document.createElement(index < 3 ? "h3" : "p");
      node.id = `innovation-${index}`;
      node.textContent = source;
      section.append(node);
    }
    document.body.append(section);
  }, sources);
  for (const { code } of siteLanguages.filter(({ code }) => code !== "en")) {
    const dictionary = JSON.parse(
      fs.readFileSync(`src/i18n/messages/complete.${code}.json`, "utf8"),
    );
    await page.evaluate(async (code) => window.setSiteTranslation!(code), code);
    for (const [index, source] of sources.entries()) {
      await expect(page.locator(`#innovation-${index}`)).toHaveText(
        source === "(MOF)"
          ? `(${dictionary.MOF})`
          : source === "（MOF）"
            ? `（${dictionary.MOF}）`
            : dictionary[source],
      );
      expect(
        await page.locator(`#innovation-${index}`).textContent(),
      ).not.toMatch(/\b(?:MOF|PID|COP|FBD|EC)\b/);
    }
    await page.evaluate(async () => window.setSiteTranslation!("en"));
    for (const [index, source] of sources.entries())
      await expect(page.locator(`#innovation-${index}`)).toHaveText(source);
  }
});

test("product headings and technical specifications use localized terms in every language", async ({
  page,
}) => {
  await page.evaluate(() => {
    const section = document.createElement("section");
    section.id = "product-terms";
    section.innerHTML = `
      <h2>FBD-AirMaXX – AHU for Process Drying</h2>
      <p class="airflow">800 CFM to 8500 CFM Once Through</p>
      <p class="temperature">Temperature Range 42-85degC, Lowest Dew Point upto +8degC.</p>
      <span class="ahu">AHU</span>
      <span class="brand">FBD-AirMaXX</span>
      <span class="unit">12345CFM</span>
      <span class="degrees">42–85degC</span>
      <span class="model">CAHU-100 / R80 / AHRI</span>`;
    document.body.append(section);
  });
  const section = page.locator("#product-terms");
  for (const language of siteLanguages.filter((item) => item.code !== "en")) {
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
    await expect(section.locator("h2")).toHaveText(
      dictionary["FBD-AirMaXX – AHU for Process Drying"],
    );
    await expect(section.locator("h2")).not.toContainText(/\bAHU\b/);
    await expect(section.locator(".airflow")).toHaveText(
      dictionary["800 CFM to 8500 CFM Once Through"],
    );
    await expect(section.locator(".temperature")).toHaveText(
      dictionary["Temperature Range 42-85degC, Lowest Dew Point upto +8degC."],
    );
    await expect(section.locator(".ahu")).toHaveText(dictionary.AHU);
    await expect(section.locator(".brand")).toHaveText(
      dictionary["FBD-AirMaXX"],
    );
    await expect(section.locator(".unit")).toHaveText(
      `12345 ${dictionary.CFM}`,
    );
    await expect(section.locator(".degrees")).toHaveText("42–85°C");
    await expect(section.locator(".model")).toHaveText("CAHU-100 / R80 / AHRI");
  }
  await page.evaluate(async () => window.setSiteTranslation!("en"));
  await expect(section.locator("h2")).toHaveText(
    "FBD-AirMaXX – AHU for Process Drying",
  );
  await expect(section.locator(".airflow")).toHaveText(
    "800 CFM to 8500 CFM Once Through",
  );
  await expect(section.locator(".ahu")).toHaveText("AHU");
  await expect(section.locator(".brand")).toHaveText("FBD-AirMaXX");
  await expect(section.locator(".unit")).toHaveText("12345CFM");
  await expect(section.locator(".degrees")).toHaveText("42–85degC");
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
