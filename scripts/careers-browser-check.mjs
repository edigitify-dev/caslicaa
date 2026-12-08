import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import { chromium, expect } from "@playwright/test";

// Run against a local development server; application email requests are mocked.
const origin = process.env.CAREERS_CHECK_ORIGIN || "http://localhost:3000";
const output = "test-results/careers-ui";
await fs.mkdir(output, { recursive: true });
let ready = false;
for (let attempt = 0; attempt < 60; attempt++) {
  try {
    const response = await fetch(`${origin}/careers`, {
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) {
      ready = true;
      break;
    }
  } catch {
    /* The local server may still be starting. */
  }
  await new Promise((resolve) => setTimeout(resolve, 500));
}
assert.ok(ready, "The local careers page must be available");

const localChrome =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
    (existsSync(localChrome) ? localChrome : undefined),
  headless: true,
});
try {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    const label = viewport.width > 1000 ? "desktop" : "mobile";
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`${origin}/careers`, { waitUntil: "networkidle" });
    await expect(page.locator("#site-preloader")).toHaveCount(0, {
      timeout: 15000,
    });
    const openings = page.locator("#open-positions");
    const count = await openings.locator("li").count();
    const firstTitle = await openings.locator("li h3").first().textContent();
    assert.ok(count > 1, "Use the local sample jobs for filter coverage");
    await page.screenshot({ path: `${output}/${label}-careers.png` });
    await page
      .getByRole("link", { name: "Explore open roles", exact: true })
      .click();
    await openings.getByLabel("Search openings").fill("NO_SUCH_OPENING_123");
    await expect(
      openings.getByRole("heading", { name: "No matching openings" }),
    ).toBeVisible();
    await openings.getByRole("button", { name: "See all openings" }).click();
    await expect(openings.locator("li")).toHaveCount(count);
    const department = await openings
      .locator("#job-department option")
      .nth(1)
      .getAttribute("value");
    await openings
      .getByLabel("Department", { exact: true })
      .selectOption(department);
    assert.ok((await openings.locator("li").count()) < count);
    await openings.getByRole("button", { name: "Clear filters" }).click();
    await openings
      .getByLabel("Location", { exact: true })
      .selectOption({ index: 1 });
    assert.ok((await openings.locator("li").count()) < count);
    await openings.getByRole("button", { name: "Clear filters" }).click();
    await openings.getByLabel("Search openings").fill(firstTitle.trim());
    await expect(openings.locator("li")).toHaveCount(1);
    await openings.getByRole("button", { name: "Clear filters" }).click();
    await openings.scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${output}/${label}-openings.png` });
    await openings
      .getByRole("link", { name: /^Apply for / })
      .first()
      .click();
    await expect(page).toHaveURL(/\/careers\/[^/#]+#apply$/);
    await expect(page.locator("#apply")).toBeVisible();
    await page.screenshot({ path: `${output}/${label}-application.png` });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `${output}/${label}-role.png` });
    await page
      .getByRole("link", { name: "Apply for this role", exact: true })
      .click();
    const form = page.locator("#apply form");
    await form.getByLabel("Full name", { exact: true }).fill("Asha Rao");
    await form
      .getByLabel("Email address", { exact: true })
      .fill("asha@example.com");
    await form.getByLabel("Phone number", { exact: true }).fill("9876543210");
    await form
      .getByRole("button", { name: "Send application", exact: true })
      .click();
    await expect(form.getByRole("alert")).toContainText(
      "Please attach your resume",
    );
    await expect(form.getByLabel("Resume / CV", { exact: true })).toBeFocused();
    await form.getByLabel("Resume / CV", { exact: true }).setInputFiles({
      name: "resume.exe",
      mimeType: "application/octet-stream",
      buffer: Buffer.from("invalid"),
    });
    await expect(form.getByRole("alert")).toContainText("PDF or Word");
    await form.getByLabel("Resume / CV", { exact: true }).setInputFiles({
      name: "large.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.alloc(5 * 1024 * 1024 + 1),
    });
    await expect(form.getByRole("alert")).toContainText("too large");
    await form.getByLabel("Resume / CV", { exact: true }).setInputFiles({
      name: "Asha-CV.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("%PDF-1.4 Test CV"),
    });
    await expect(form.getByText("Asha-CV.pdf", { exact: true })).toBeVisible();
    await form.getByRole("button", { name: "Remove resume" }).click();
    await expect(form.getByText("Asha-CV.pdf", { exact: true })).toHaveCount(0);
    await form.locator("#app-resume").evaluate((input) => {
      const transfer = new DataTransfer();
      transfer.items.add(
        new File(["%PDF-1.4 Test CV"], "Asha-CV.pdf", {
          type: "application/pdf",
        }),
      );
      input.parentElement.dispatchEvent(
        new DragEvent("drop", {
          bubbles: true,
          cancelable: true,
          dataTransfer: transfer,
        }),
      );
    });
    await expect(form.getByText("Asha-CV.pdf", { exact: true })).toBeVisible();
    let sends = 0;
    let release;
    const pending = new Promise((resolve) => {
      release = resolve;
    });
    await page.route("**/api/applications", async (route) => {
      sends++;
      const body = route.request().postDataBuffer().toString();
      assert.ok(
        body.includes("Asha-CV.pdf") && body.includes("%PDF-1.4 Test CV"),
      );
      if (sends === 1)
        return route.fulfill({
          status: 503,
          json: { error: "Please try again or email hr@casilica.com." },
        });
      await pending;
      return route.fulfill({ status: 200, json: { ok: true } });
    });
    await form
      .getByRole("button", { name: "Send application", exact: true })
      .click();
    await expect(form.getByRole("alert")).toContainText("hr@casilica.com");
    await expect(form.getByLabel("Full name", { exact: true })).toHaveValue(
      "Asha Rao",
    );
    await expect(form.getByText("Asha-CV.pdf", { exact: true })).toBeVisible();
    await form
      .getByRole("button", { name: "Send application", exact: true })
      .click();
    await expect(
      form.getByRole("button", { name: "Sending application…", exact: true }),
    ).toBeDisabled();
    release();
    await expect(
      page.getByRole("heading", { name: "Application received", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByText("We’ll get in touch at asha@example.com", {
        exact: false,
      }),
    ).toBeVisible();
    assert.equal(sends, 2);
    await page.screenshot({ path: `${output}/${label}-success.png` });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      "The page must fit the viewport without horizontal scrolling",
    );
    assert.deepEqual(errors, [], "No browser runtime errors");
    console.log(
      `${label}: filters, direct apply, file validation/removal/drop, failed send, retry, loading and success passed`,
    );
    await page.close();
  }
} finally {
  await browser.close();
}
