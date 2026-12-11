import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { chromium, expect } from "@playwright/test";
import { config } from "dotenv";
import { SignJWT } from "jose";

// Local UI checks mock storage: no enquiry contact details leave this browser.
config({ path: ".env.local", quiet: true });
const origin = new URL(
  process.env.ENQUIRIES_CHECK_ORIGIN || "http://localhost:3000",
).origin;
assert.ok(
  ["localhost", "127.0.0.1", "[::1]"].includes(new URL(origin).hostname),
);
await mkdir("test-results/enquiries", { recursive: true });
const token = await new SignJWT({
  adminId: -1,
  email: "enquiries@example.test",
  name: "Enquiry check",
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
try {
  const guest = await browser.newContext();
  assert.equal(
    (await guest.request.get(`${origin}/api/admin/enquiries`)).status(),
    401,
  );
  assert.equal(
    (
      await guest.request.patch(
        `${origin}/api/admin/enquiries/00000000-0000-4000-8000-000000000000`,
        { data: { status: "closed" } },
      )
    ).status(),
    401,
  );
  const guestPage = await guest.newPage();
  await guestPage.goto(`${origin}/admin/enquiries`);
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
    const records = [];
    let attempts = 0;
    let firstReference;
    await context.route(`${origin}/api/enquiries`, async (route) => {
      assert.equal(route.request().method(), "POST");
      const body = route.request().postDataJSON();
      attempts++;
      if (attempts === 1) {
        firstReference = body.id;
        await route.fulfill({
          status: 503,
          json: { error: "Simulated storage failure. Please retry." },
        });
        return;
      }
      if (attempts === 2)
        assert.equal(
          body.id,
          firstReference,
          "Retries keep the same enquiry reference",
        );
      records.unshift({
        ...body,
        status: "new",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      await route.fulfill({ status: 201, json: { ok: true } });
    });
    await context.route(`${origin}/api/admin/enquiries**`, async (route) => {
      const url = new URL(route.request().url());
      if (route.request().method() === "PATCH") {
        const record = records.find(
          (item) => item.id === url.pathname.split("/").pop(),
        );
        assert.ok(record);
        record.status = route.request().postDataJSON().status;
        await route.fulfill({ json: record });
        return;
      }
      assert.equal(route.request().method(), "GET");
      const query = (url.searchParams.get("q") ?? "").toLowerCase();
      const source = url.searchParams.get("source");
      const status = url.searchParams.get("status");
      const items = records.filter(
        (item) =>
          (!source || item.source === source) &&
          (!status || item.status === status) &&
          (!query ||
            `${item.name} ${item.email} ${item.message}`
              .toLowerCase()
              .includes(query)),
      );
      await route.fulfill({
        json: { items, total: items.length, page: 1, pageSize: 20 },
      });
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`${origin}/contact`);
    await expect(page.locator("#site-preloader")).toHaveCount(0, {
      timeout: 20000,
    });
    const trigger = page.getByRole("button", {
      name: "Open enquiry form",
      exact: true,
    });
    await expect(trigger).toBeVisible();
    const position = await trigger.boundingBox();
    const whatsapp = page.getByRole("link", {
      name: "Chat with us on WhatsApp",
    });
    if (await whatsapp.count()) {
      const whatsappPosition = await whatsapp.boundingBox();
      assert.ok(
        position.y + position.height < whatsappPosition.y,
        "Enquiry button sits above WhatsApp",
      );
    }
    await page.evaluate(() => window.scrollTo(0, 500));
    const scrolledPosition = await trigger.boundingBox();
    assert.equal(
      Math.round(position.y),
      Math.round(scrolledPosition.y),
      "Enquiry button stays fixed while scrolling",
    );
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    const form = dialog.getByRole("form", { name: "Enquiry form" });
    await expect(form.locator('[name="name"]')).toBeFocused();
    await form.locator('[name="name"]').fill("Floating visitor");
    await form.locator('[name="email"]').fill("floating@example.test");
    await form.locator('[name="company"]').fill("Floating company");
    await form.locator('[name="phone"]').fill("9876543210");
    await form
      .locator('[name="requirement"]')
      .fill("Need humidity control for our facility.");
    await form
      .getByRole("button", { name: "Submit Enquiry", exact: true })
      .click();
    await expect(form.getByRole("alert")).toContainText(
      "Simulated storage failure",
    );
    await expect(form.locator('[name="name"]')).toHaveValue("Floating visitor");
    await page.screenshot({
      path: `test-results/enquiries/${label}-modal.png`,
    });
    await form
      .getByRole("button", { name: "Submit Enquiry", exact: true })
      .click();
    await expect(
      dialog.getByRole("heading", { name: "Got it, thank you." }),
    ).toBeVisible();
    assert.equal(records[0].source, "floating");
    assert.equal(records[0].pagePath, "/contact");
    await dialog
      .getByRole("button", { name: "Close", exact: true })
      .first()
      .click();
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();

    const contact = page.getByRole("form", { name: "Contact enquiry" });
    await contact
      .getByLabel("Full Name", { exact: true })
      .fill("Contact visitor");
    await contact
      .getByLabel("Email", { exact: true })
      .fill("contact@example.test");
    await contact
      .getByLabel("Message", { exact: true })
      .fill("Please arrange a consultation.");
    await contact
      .getByRole("button", { name: "Send Message", exact: true })
      .click();
    await expect(
      page.getByRole("heading", { name: "Enquiry received", exact: true }),
    ).toBeVisible();
    assert.equal(records[0].source, "contact");
    assert.equal(records.length, 2);
    await page.screenshot({
      path: `test-results/enquiries/${label}-contact-success.png`,
    });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    );

    await page.goto(`${origin}/admin/enquiries`);
    await expect(
      page.getByRole("heading", { name: "Enquiries", exact: true }),
    ).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(2);
    await expect(
      page.getByRole("button", { name: "Open enquiry form" }),
    ).toHaveCount(0);
    await page.screenshot({
      path: `test-results/enquiries/${label}-inbox.png`,
    });
    await page
      .getByRole("combobox", { name: "Source", exact: true })
      .selectOption("contact");
    await expect(page.getByRole("article")).toHaveCount(1);
    await expect(page.getByRole("article")).toContainText(
      "Please arrange a consultation.",
    );
    await page
      .getByRole("combobox", {
        name: "Status for Contact visitor",
        exact: true,
      })
      .selectOption("contacted");
    await expect(page.getByRole("status")).toContainText("marked contacted");
    await page
      .getByRole("combobox", { name: "Status", exact: true })
      .selectOption("new");
    await expect(
      page.getByText("No enquiries found.", { exact: true }),
    ).toBeVisible();
    await page
      .getByRole("combobox", { name: "Status", exact: true })
      .selectOption("");
    await page
      .getByRole("combobox", { name: "Source", exact: true })
      .selectOption("");
    await page
      .getByRole("searchbox", { name: "Search enquiries", exact: true })
      .fill("floating@example.test");
    await page.getByRole("button", { name: "Search", exact: true }).click();
    await expect(page.getByRole("article")).toHaveCount(1);
    await expect(page.getByRole("article")).toContainText("Floating visitor");
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    );
    assert.deepEqual(errors, []);
    console.log(
      `${label}: fixed placement, modal focus, failed submit/retry, both sources in inbox, filters, status updates and search passed.`,
    );
    await context.close();
  }
} finally {
  await browser.close();
}
