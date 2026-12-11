import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import { chromium, expect } from "@playwright/test";
import { config } from "dotenv";
import { SignJWT } from "jose";

// Mock submissions, inbox records, downloads and deletion; no real data or HR emails.
config({ path: ".env.local", quiet: true });
const origin = new URL(
  process.env.APPLICATIONS_CHECK_ORIGIN || "http://localhost:3000",
).origin;
assert.ok(
  ["localhost", "127.0.0.1", "[::1]"].includes(new URL(origin).hostname),
);
await mkdir("test-results/applications", { recursive: true });
const token = await new SignJWT({
  adminId: -1,
  email: "applications@example.test",
  name: "Application check",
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
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
    (existsSync(chrome) ? chrome : undefined),
  headless: true,
});
const enquiryId = "2e1c0368-71dc-43b1-b4e8-424a48840550";
const cv = Buffer.from("%PDF-1.4\nBrowser test CV\n%%EOF");
try {
  const guest = await browser.newContext();
  assert.equal(
    (await guest.request.get(`${origin}/api/admin/applications`)).status(),
    401,
  );
  assert.equal(
    (
      await guest.request.get(
        `${origin}/api/admin/applications/${enquiryId}/resume`,
      )
    ).status(),
    401,
  );
  assert.equal(
    (
      await guest.request.delete(
        `${origin}/api/admin/applications/${enquiryId}`,
      )
    ).status(),
    401,
  );
  assert.equal(
    (
      await guest.request.delete(`${origin}/api/admin/enquiries/${enquiryId}`)
    ).status(),
    401,
  );
  const guestPage = await guest.newPage();
  await guestPage.goto(`${origin}/admin/applications`);
  await expect(guestPage).toHaveURL(/\/admin\/login$/);
  await guest.close();

  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    const label = viewport.width > 1000 ? "desktop" : "mobile";
    const context = await browser.newContext({
      viewport,
      reducedMotion: "reduce",
    });
    await context.addCookies([
      { name: "admin_token", value: token, url: origin },
    ]);
    const applications = [];
    const enquiries = [
      {
        id: enquiryId,
        name: "Enquiry visitor",
        email: "enquiry@example.test",
        phone: "9876543210",
        company: "Example Ltd",
        topic: "Request a Quote",
        product: "Other",
        message: "Please contact us.",
        source: "contact",
        pagePath: "/contact",
        status: "new",
        createdAt: new Date().toISOString(),
      },
    ];
    let submissions = 0;
    let reference;
    let applicationDeletes = 0;
    let enquiryDeletes = 0;
    let resumeRequests = 0;
    await context.route(`${origin}/api/applications`, async (route) => {
      const form = await new Request(route.request().url(), {
        method: "POST",
        headers: { "content-type": route.request().headers()["content-type"] },
        body: route.request().postDataBuffer(),
      }).formData();
      submissions++;
      if (submissions === 1) {
        reference = form.get("id");
        await route.fulfill({
          status: 503,
          json: { error: "Simulated application save failure." },
        });
        return;
      }
      assert.equal(form.get("id"), reference);
      assert.deepEqual(Buffer.from(await form.get("resume").arrayBuffer()), cv);
      applications.push({
        id: reference,
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        jobSlug: form.get("jobSlug"),
        jobTitle: form.get("jobTitle"),
        message: form.get("message"),
        resumeFilename: "Asha-CV.pdf",
        resumeContentType: "application/pdf",
        resumeSize: cv.length,
        hrEmailStatus: "sent",
        createdAt: new Date().toISOString(),
      });
      await route.fulfill({ json: { ok: true } });
    });
    await context.route(
      (url) =>
        url.origin === origin &&
        url.pathname.startsWith("/api/admin/applications"),
      async (route) => {
        const url = new URL(route.request().url());
        if (url.pathname.endsWith("/resume")) {
          resumeRequests++;
          await route.fulfill({
            body: cv,
            headers: {
              "Content-Type": "application/pdf",
              "Content-Disposition": 'attachment; filename="Asha-CV.pdf"',
            },
          });
          return;
        }
        if (route.request().method() === "DELETE") {
          applicationDeletes++;
          if (applicationDeletes === 1) {
            await route.fulfill({
              status: 503,
              json: { error: "Simulated application deletion failure." },
            });
            return;
          }
          applications.splice(
            applications.findIndex(
              (item) => item.id === url.pathname.split("/").pop(),
            ),
            1,
          );
          await route.fulfill({ json: { deleted: true } });
          return;
        }
        const query = (url.searchParams.get("q") ?? "").toLowerCase();
        const items = applications.filter(
          (item) =>
            !query ||
            `${item.name} ${item.email} ${item.jobTitle}`
              .toLowerCase()
              .includes(query),
        );
        await route.fulfill({
          json: { items, total: items.length, page: 1, pageSize: 20 },
        });
      },
    );
    await context.route(
      (url) =>
        url.origin === origin &&
        url.pathname.startsWith("/api/admin/enquiries"),
      async (route) => {
        if (route.request().method() === "DELETE") {
          enquiryDeletes++;
          if (enquiryDeletes === 1) {
            await route.fulfill({
              status: 503,
              json: { error: "Simulated enquiry deletion failure." },
            });
            return;
          }
          enquiries.splice(0, 1);
          await route.fulfill({ json: { deleted: true } });
          return;
        }
        await route.fulfill({
          json: {
            items: enquiries,
            total: enquiries.length,
            page: 1,
            pageSize: 20,
          },
        });
      },
    );
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`${origin}/careers`);
    await expect(page.locator("#site-preloader")).toHaveCount(0, {
      timeout: 20000,
    });
    await page
      .locator("#open-positions")
      .getByRole("link", { name: /^Apply for / })
      .first()
      .click();
    const form = page.locator("#apply form");
    await form.getByLabel("Full name", { exact: true }).fill("Asha Rao");
    await form
      .getByLabel("Email address", { exact: true })
      .fill("asha@example.test");
    await form.getByLabel("Phone number", { exact: true }).fill("9876543210");
    await form.getByLabel("Resume / CV", { exact: true }).setInputFiles({
      name: "Asha-CV.pdf",
      mimeType: "application/pdf",
      buffer: cv,
    });
    await form
      .getByRole("button", { name: "Send application", exact: true })
      .click();
    await expect(form.getByRole("alert")).toContainText(
      "Simulated application save failure",
    );
    await expect(form.getByLabel("Full name", { exact: true })).toHaveValue(
      "Asha Rao",
    );
    await form
      .getByRole("button", { name: "Send application", exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: "Application received", exact: true }),
    ).toBeVisible();
    assert.equal(applications.length, 1);

    await page.goto(`${origin}/admin/applications`);
    await expect(page.getByRole("article")).toHaveCount(1);
    await expect(page.getByRole("article")).toContainText("Asha Rao");
    const pendingDownload = page.waitForEvent("download");
    await page.getByRole("link", { name: "Download CV", exact: true }).click();
    const download = await pendingDownload;
    assert.equal(
      resumeRequests,
      1,
      "The CV download must use the mocked response",
    );
    assert.equal(download.suggestedFilename(), "Asha-CV.pdf");
    const downloadPath = `test-results/applications/${label}-CV.pdf`;
    await download.saveAs(downloadPath);
    assert.deepEqual(await readFile(downloadPath), cv);
    await page.screenshot({
      path: `test-results/applications/${label}-inbox.png`,
    });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    );
    const removeApplication = page.getByRole("button", {
      name: "Delete application from Asha Rao",
      exact: true,
    });
    page.once("dialog", (dialog) => dialog.dismiss());
    await removeApplication.click();
    assert.equal(applicationDeletes, 0);
    page.once("dialog", (dialog) => dialog.accept());
    await removeApplication.click();
    await expect(
      page
        .locator('[role="alert"]')
        .filter({ hasText: "Simulated application deletion failure" }),
    ).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(1);
    page.once("dialog", (dialog) => dialog.accept());
    await removeApplication.click();
    await expect(
      page.getByText("No applications found.", { exact: true }),
    ).toBeVisible();

    await page.goto(`${origin}/admin/enquiries`);
    const removeEnquiry = page.getByRole("button", {
      name: "Delete enquiry from Enquiry visitor",
      exact: true,
    });
    await expect(removeEnquiry).toBeVisible();
    page.once("dialog", (dialog) => dialog.dismiss());
    await removeEnquiry.click();
    assert.equal(enquiryDeletes, 0);
    page.once("dialog", (dialog) => dialog.accept());
    await removeEnquiry.click();
    await expect(
      page
        .locator('[role="alert"]')
        .filter({ hasText: "Simulated enquiry deletion failure" }),
    ).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(1);
    page.once("dialog", (dialog) => dialog.accept());
    await removeEnquiry.click();
    await expect(
      page.getByText("No enquiries found.", { exact: true }),
    ).toBeVisible();
    assert.deepEqual(errors, []);
    console.log(
      `${label}: application submission/retry, admin inbox, CV download, and cancel/failure/retry deletion for both inboxes passed.`,
    );
    await context.close();
  }
} finally {
  await browser.close();
}
