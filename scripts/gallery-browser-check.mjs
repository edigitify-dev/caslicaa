import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium, expect } from "@playwright/test";
import { config } from "dotenv";
import { SignJWT } from "jose";

// Mock gallery writes and uploads so this check never changes saved content.
config({ path: ".env.local", quiet: true });
const origin = new URL(
  process.env.GALLERY_CHECK_ORIGIN || "http://localhost:3000",
).origin;
assert.ok(
  ["localhost", "127.0.0.1", "[::1]"].includes(new URL(origin).hostname),
);
const token = await new SignJWT({ adminId: -1, email: "gallery@example.test" })
  .setProtectedHeader({ alg: "HS256" })
  .setIssuedAt()
  .setExpirationTime("5m")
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
try {
  const context = await browser.newContext();
  await context.addCookies([
    { name: "admin_token", value: token, url: origin },
  ]);
  let record = {
    revision: 1,
    categories: [{ slug: "facilities", label: "Facilities" }],
    items: [
      {
        id: "existing",
        src: "/new/factory.png",
        caption: "Existing facility",
        alt: "Facility",
        category: "facilities",
        mediaType: "image",
      },
    ],
  };
  let rejectSave = true;
  await context.route(`${origin}/api/admin/gallery`, async (route) => {
    if (route.request().method() === "PUT") {
      const body = route.request().postDataJSON();
      assert.equal(body.revision, record.revision);
      if (rejectSave) {
        rejectSave = false;
        await route.fulfill({
          status: 503,
          json: { error: "Simulated save failure." },
        });
        return;
      }
      record = { ...body, revision: record.revision + 1 };
    } else assert.equal(route.request().method(), "GET");
    await route.fulfill({ json: record });
  });
  await context.route(`${origin}/api/admin/upload`, async (route) => {
    assert.equal(route.request().method(), "POST");
    await route.fulfill({ json: { url: "/new/factory.png" } });
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${origin}/admin/gallery`);
  await page.getByLabel("Category name", { exact: true }).fill("Events");
  await page.getByRole("button", { name: "Create category" }).click();
  await expect(page.locator('p[role="alert"]')).toHaveText(
    "Simulated save failure.",
  );
  await expect(page.getByLabel("Category name", { exact: true })).toHaveValue(
    "Events",
  );
  await page.getByRole("button", { name: "Create category" }).click();
  await expect(
    page.getByRole("button", { name: "Events (0)", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  assert.equal(record.items.length, 1);
  await page.getByRole("button", { name: "Add photo", exact: true }).click();
  await expect(
    page.getByRole("combobox", { name: "Category", exact: true }),
  ).toHaveValue("events");
  await page.locator("#photo-title").fill("Annual event");
  await page.getByLabel("Choose gallery image file").setInputFiles({
    name: "photo.png",
    mimeType: "image/png",
    buffer: Buffer.from("mock upload"),
  });
  await expect(page.getByLabel("Gallery image URL")).toHaveValue(
    "/new/factory.png",
  );
  await page
    .getByRole("button", { name: "Add to gallery", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Annual event", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Existing facility", exact: true }),
  ).toHaveCount(0);
  assert.equal(record.items[1].category, "events");
  await page.reload();
  await page.getByRole("button", { name: "Events (1)", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Annual event", exact: true }),
  ).toBeVisible();
  await page.getByLabel("Category name", { exact: true }).fill("EVENTS");
  await page.getByRole("button", { name: "Create category" }).click();
  await expect(page.locator('p[role="alert"]')).toContainText(
    "unique category name",
  );
  await page
    .getByRole("button", { name: "Edit Annual event", exact: true })
    .click();
  await page
    .getByRole("combobox", { name: "Category", exact: true })
    .selectOption("facilities");
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Events (0)", exact: true }),
  ).toBeVisible();
  assert.equal(record.items[1].category, "facilities");
  assert.deepEqual(errors, []);
  console.log(
    "Gallery browser check passed: category creation, failure/retry, upload, category filtering, reload, duplicate rejection and reassignment.",
  );
  await context.close();
} finally {
  await browser.close();
}
