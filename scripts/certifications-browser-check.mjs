import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { chromium, expect } from "@playwright/test";
import { build } from "esbuild";
import { config } from "dotenv";
import { SignJWT } from "jose";
import sharp from "sharp";

// All certificate writes and uploads are intercepted. Fixture documents exist
// only in this browser context and are never added to the real collection.
config({ path: ".env.local", quiet: true });
const origin = new URL(
  process.env.CERTIFICATIONS_CHECK_ORIGIN || "http://127.0.0.1:3106",
).origin;
assert.ok(
  ["localhost", "127.0.0.1", "[::1]"].includes(new URL(origin).hostname),
);
const token = await new SignJWT({
  adminId: -1,
  email: "certificates@example.test",
  name: "Certificate tester",
})
  .setProtectedHeader({ alg: "HS256" })
  .setIssuedAt()
  .setExpirationTime("10m")
  .sign(
    new TextEncoder().encode(
      process.env.ADMIN_SECRET ?? "casilica-admin-secret-change-me",
    ),
  );
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
    (existsSync(chrome) ? chrome : undefined),
});
const directory = "output/certifications-check";
await mkdir(directory, { recursive: true });
const fixture = {
  id: "quality",
  title: "Test quality certificate",
  issuer: "Example issuing organization",
  number: "TEST-001",
  description: "Test document for checking the certificate gallery.",
  image: "/test-certificate.webp",
  document: "/test-certificate.pdf",
  issuedOn: "2026-01-01",
  expiresOn: "2027-01-01",
  published: true,
};
const image = await sharp(
  Buffer.from(
    '<svg width="720" height="960" xmlns="http://www.w3.org/2000/svg"><rect width="720" height="960" fill="#fff"/><rect x="35" y="35" width="650" height="890" fill="none" stroke="#a48d5e" stroke-width="2"/><text x="360" y="280" font-size="18" text-anchor="middle" fill="#8b947f">TEST DOCUMENT</text><text x="360" y="390" font-family="serif" font-size="44" text-anchor="middle" fill="#183e32">Certificate</text><text x="360" y="450" font-size="16" text-anchor="middle" fill="#63765c">Browser test fixture only</text><path d="M160 550h400M160 580h400M210 610h300" stroke="#dedfd4" stroke-width="2"/><circle cx="360" cy="760" r="42" stroke="#a48d5e" fill="none"/></svg>',
  ),
)
  .webp()
  .toBuffer();
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
  });
  await context.addCookies([
    { name: "admin_token", value: token, url: origin },
  ]);
  let record = { revision: 0, items: [] };
  let rejectSave = false;
  let rejectUpload = false;
  let uploads = 0;
  await context.route(`${origin}/api/admin/certifications`, async (route) => {
    if (route.request().method() === "PUT") {
      const body = route.request().postDataJSON();
      assert.equal(body.revision, record.revision);
      if (rejectSave) {
        rejectSave = false;
        return route.fulfill({
          status: 409,
          json: {
            error:
              "Certificates changed in another session. Reload before saving again.",
          },
        });
      }
      record = { ...body, revision: record.revision + 1 };
    }
    await route.fulfill({ json: record });
  });
  await context.route(`${origin}/test-certificate.webp`, (route) =>
    route.fulfill({ contentType: "image/webp", body: image }),
  );
  await context.route(`${origin}/api/admin/upload`, async (route) => {
    uploads++;
    if (rejectUpload) {
      rejectUpload = false;
      return route.fulfill({
        status: 500,
        json: { error: "Simulated upload failure." },
      });
    }
    const isPdf = route
      .request()
      .postDataBuffer()
      ?.includes(Buffer.from("application/pdf"));
    await route.fulfill({
      json: { url: isPdf ? fixture.document : fixture.image },
    });
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${origin}/admin/certifications`);
  await expect(
    page.getByRole("heading", { name: "Certifications", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Add certificate", exact: true })
    .click();
  await page.getByLabel("Certificate title").fill(fixture.title);
  await page
    .getByLabel("Issuing organization", { exact: true })
    .fill(fixture.issuer);
  await page.getByRole("button", { name: "Save certificate" }).click();
  await expect(page.locator('p[role="alert"]')).toContainText(
    "Upload a certificate image or PDF",
  );
  assert.equal(record.items.length, 0);
  rejectUpload = true;
  await page
    .getByLabel("Choose certificate image file", { exact: true })
    .setInputFiles({
      name: "test.webp",
      mimeType: "image/webp",
      buffer: image,
    });
  await expect(page.getByText("Simulated upload failure.")).toBeVisible();
  await page
    .getByLabel("Choose certificate image file", { exact: true })
    .setInputFiles({
      name: "test.webp",
      mimeType: "image/webp",
      buffer: image,
    });
  await expect(
    page.getByLabel("Certificate image URL", { exact: true }),
  ).toHaveValue(fixture.image);
  await page
    .getByLabel("Choose certificate pdf file", { exact: true })
    .setInputFiles({
      name: "certificate.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("%PDF-1.4\nTest document\n%%EOF"),
    });
  await expect(page.getByText("Certificate PDF attached")).toBeVisible();
  rejectSave = true;
  await page.getByRole("button", { name: "Save certificate" }).click();
  await expect(page.locator('p[role="alert"]')).toContainText(
    "changed in another session",
  );
  await expect(page.getByLabel("Certificate title")).toHaveValue(fixture.title);
  await page.getByRole("button", { name: "Save certificate" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "Certificate saved and published.",
  );
  assert.equal(record.items[0].document, fixture.document);
  await page
    .getByRole("button", { name: `Edit ${fixture.title}`, exact: true })
    .click();
  await page.getByLabel("Publish on the website").uncheck();
  await page.getByRole("button", { name: "Save certificate" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "Certificate saved as a draft.",
  );
  assert.equal(record.items[0].published, false);
  await page
    .getByRole("button", { name: "Add certificate", exact: true })
    .click();
  await page.getByLabel("Certificate title").fill("Second certificate");
  await page
    .getByLabel("Certificate image URL", { exact: true })
    .fill(fixture.image);
  await page.getByRole("button", { name: "Save certificate" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "Certificate saved and published.",
  );
  await page
    .getByRole("button", { name: "Move Second certificate up", exact: true })
    .click();
  await expect(page.getByRole("status")).toHaveText(
    "Certificate order updated.",
  );
  assert.equal(record.items[0].title, "Second certificate");
  await page.screenshot({
    path: `${directory}/admin-desktop.png`,
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect
    .poll(async () =>
      page
        .locator("aside")
        .evaluate((element) => element.getBoundingClientRect().right),
    )
    .toBeLessThanOrEqual(0);
  await expect(
    page.getByRole("button", { name: "Add certificate", exact: true }),
  ).toBeVisible();
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  );
  await page.screenshot({
    path: `${directory}/admin-mobile.png`,
    fullPage: true,
  });
  page.once("dialog", (dialog) => dialog.dismiss());
  await page
    .getByRole("button", { name: "Remove Second certificate", exact: true })
    .click();
  assert.equal(record.items.length, 2);
  page.once("dialog", (dialog) => dialog.accept());
  await page
    .getByRole("button", { name: "Remove Second certificate", exact: true })
    .click();
  await expect(page.getByRole("status")).toHaveText("Certificate removed.");
  assert.equal(record.items.length, 1);
  await page.goto(`${origin}/certifications`);
  await expect(page.locator("#site-preloader")).toBeHidden({ timeout: 20000 });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Certifications",
  );
  await expect(
    page.getByText("Certificates will be available here soon."),
  ).toBeVisible();
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  );
  await page.screenshot({
    path: `${directory}/public-mobile.png`,
    fullPage: true,
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({
    path: `${directory}/public-desktop.png`,
    fullPage: true,
  });

  // Mount the real gallery component with fixtures inside the production page
  // to exercise image previews without publishing test records to the database.
  const bundle = await build({
    stdin: {
      contents: `import React from 'react'; import {createRoot} from 'react-dom/client'; import {CertificationsGallery} from './src/components/certifications/certifications-gallery'; const host=document.createElement('div');host.id='test-gallery';document.querySelector('#certificate-collection>div').append(host);createRoot(host).render(React.createElement(CertificationsGallery,{items:${JSON.stringify([fixture, { ...fixture, id: "pdf-only", title: "PDF-only test certificate", image: "" }])}}));`,
      resolveDir: process.cwd(),
      loader: "tsx",
    },
    bundle: true,
    write: false,
    platform: "browser",
    format: "iife",
    define: { "process.env.NODE_ENV": '"production"', "process.env": "{}" },
  });
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  await expect(
    page.getByRole("heading", { name: fixture.title, exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: `View ${fixture.title}`, exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(
    page.getByRole("button", { name: `View ${fixture.title}`, exact: true }),
  ).toBeFocused();
  await page
    .getByRole("button", { name: "View certificate", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Close certificate preview", exact: true })
    .click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.locator("#test-gallery").screenshot({
    path: `${directory}/gallery-desktop.png`,
    style: "header { visibility: hidden; }",
  });
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  );
  await page
    .getByRole("button", { name: `View ${fixture.title}`, exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.screenshot({ path: `${directory}/preview-mobile.png` });
  await page.keyboard.press("Escape");
  assert.equal(uploads, 3);
  assert.deepEqual(errors, []);
  const anonymous = await browser.newContext();
  const anonymousPage = await anonymous.newPage();
  await anonymousPage.goto(`${origin}/admin/certifications`);
  await expect(anonymousPage).toHaveURL(`${origin}/admin/login`);
  const unauthorized = await anonymous.request.get(
    `${origin}/api/admin/certifications`,
  );
  assert.equal(unauthorized.status(), 401);
  await anonymous.close();
  console.log(
    "Certificate desktop/mobile checks passed: uploads, create/edit/draft, ordering, failure recovery, confirmed removal, image modal, keyboard focus, PDF links and admin access. Screenshots:",
    directory,
  );
} finally {
  await browser.close();
}
