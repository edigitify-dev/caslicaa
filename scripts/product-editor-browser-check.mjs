import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium, expect } from "@playwright/test";
import { config } from "dotenv";
import { SignJWT } from "jose";

// Use a local server and intercept product/catalogue APIs: no database writes or uploads.
config({ path: ".env.local", quiet: true });
const origin = new URL(
  process.env.PRODUCT_EDITOR_CHECK_ORIGIN || "http://localhost:3000",
).origin;
assert.ok(
  ["localhost", "127.0.0.1", "[::1]"].includes(new URL(origin).hostname),
);
const token = await new SignJWT({
  adminId: -1,
  email: "product-editor-check@example.test",
  name: "Product editor check",
})
  .setProtectedHeader({ alg: "HS256" })
  .setIssuedAt()
  .setExpirationTime("5m")
  .sign(
    new TextEncoder().encode(
      process.env.ADMIN_SECRET ?? "casilica-admin-secret-change-me",
    ),
  );

const localChrome =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({
  executablePath:
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
    (existsSync(localChrome) ? localChrome : undefined),
  headless: true,
});

try {
  const context = await browser.newContext();
  await context.addCookies([
    { name: "admin_token", value: token, url: origin },
  ]);
  let record = {
    revision: 1,
    items: [
      {
        id: "form-check",
        slug: "form-check",
        title: "Form check product",
        category: "Dehumidifiers",
        modelSeries: "",
        dewPointRating: "",
        subtitle: "",
        description: "Product used for the local form regression check.",
        overview: "",
        mainImage: "/products/5.png",
        gallery: [],
        specifications: [],
        features: [],
        applications: [],
      },
    ],
  };
  let productSaves = 0;
  let catalogueUploads = 0;
  await context.route(`${origin}/api/admin/products`, async (route) => {
    if (route.request().method() === "PATCH") {
      productSaves++;
      const body = route.request().postDataJSON();
      record = { revision: record.revision + 1, items: [body.product] };
    } else assert.equal(route.request().method(), "GET");
    await route.fulfill({ json: record });
  });
  await context.route(`${origin}/api/admin/catalogues**`, async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({ json: { catalogues: [] } });
      return;
    }
    assert.equal(route.request().method(), "POST");
    catalogueUploads++;
    const body = route.request().postDataBuffer().toString();
    assert.ok(body.includes("form-check") && body.includes("%PDF-1.4"));
    if (catalogueUploads === 1) {
      await route.fulfill({
        status: 503,
        json: { error: "Simulated catalogue upload failure." },
      });
      return;
    }
    await route.fulfill({
      json: {
        id: "catalogue-check",
        label: "50 Hz model",
        specifications: "400 V",
        filename: "form-check.pdf",
      },
    });
  });

  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      /hydration|cannot be a descendant|cannot contain a nested|validateDOMNesting/i.test(
        message.text(),
      )
    )
      errors.push(message.text());
  });
  await page.goto(`${origin}/admin/products/form-check`);
  const productForm = page.getByRole("form", { name: "Product details" });
  const catalogueForm = page.getByRole("form", {
    name: "Add product catalogue",
  });
  const catalogueSection = page.locator("#catalogue-upload");
  const save = productForm.getByRole("button", {
    name: "Save product",
    exact: true,
  });
  const add = catalogueForm.getByRole("button", {
    name: "Add catalogue",
    exact: true,
  });
  await expect(add).toBeEnabled();
  await expect(page.locator("form form")).toHaveCount(0);
  assert.equal(
    await productForm.evaluate((form) => form.checkValidity()),
    true,
  );
  assert.equal(
    await catalogueForm.evaluate((form) => form.checkValidity()),
    false,
  );

  // Empty required PDF fields must not block saving the product.
  await save.click();
  await expect(page).toHaveURL(`${origin}/admin/products`);
  assert.equal(productSaves, 1);
  assert.equal(catalogueUploads, 0);

  await page.goto(`${origin}/admin/products/form-check`);
  await expect(add).toBeEnabled();
  const title = productForm.getByLabel("Title *", { exact: true });
  await title.fill("");
  await catalogueForm
    .getByLabel("Catalogue name", { exact: true })
    .fill("50 Hz model");
  await catalogueForm
    .getByLabel("Specifications", { exact: true })
    .fill("400 V");
  await catalogueForm.locator('input[type="file"]').setInputFiles({
    name: "form-check.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4\nLocal form check\n%%EOF"),
  });
  assert.equal(
    await productForm.evaluate((form) => form.checkValidity()),
    false,
  );
  assert.equal(
    await catalogueForm.evaluate((form) => form.checkValidity()),
    true,
  );

  // Catalogue failure and retry must not submit or validate the product form.
  await add.click();
  await expect(catalogueSection.getByRole("alert")).toContainText(
    "Simulated catalogue upload failure.",
  );
  await expect(
    catalogueForm.getByLabel("Catalogue name", { exact: true }),
  ).toHaveValue("50 Hz model");
  await expect(catalogueForm.locator('input[type="file"]')).not.toHaveValue("");
  await expect(add).toBeEnabled();
  await catalogueForm
    .getByLabel("Catalogue name", { exact: true })
    .press("Enter");
  await expect(catalogueSection.getByRole("status")).toContainText(
    "Catalogue added.",
  );
  await expect(title).toHaveValue("");
  await expect(
    catalogueForm.getByLabel("Catalogue name", { exact: true }),
  ).toHaveValue("");
  await expect(catalogueForm.locator('input[type="file"]')).toHaveValue("");
  assert.equal(productSaves, 1);
  assert.equal(catalogueUploads, 2);

  await title.fill("Updated product");
  await save.click();
  await expect(page).toHaveURL(`${origin}/admin/products`);
  assert.equal(productSaves, 2);
  assert.equal(record.items[0].title, "Updated product");

  await page.goto(`${origin}/admin/products/new`);
  await expect(
    page.getByText(
      "Save this product first, then open it to add its catalogues.",
    ),
  ).toBeVisible();
  await expect(page.getByRole("form")).toHaveCount(1);
  assert.deepEqual(errors, []);
  console.log(
    "Product editor check passed: separate forms, independent validation, save, upload failure/retry, keyboard submission, and new-product flow.",
  );
  await context.close();
} finally {
  await browser.close();
}
