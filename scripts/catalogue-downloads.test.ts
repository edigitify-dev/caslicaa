import assert from "node:assert/strict";
import test from "node:test";
import {
  generateCatalogueCode,
  hashCatalogueCode,
  matchesCatalogueCode,
} from "../src/lib/catalogue-otp";
import { getBrevoConfig, sendCatalogueCode } from "../src/lib/brevo";
import {
  encryptCatalogue,
  decryptCatalogue,
} from "../src/lib/catalogue-crypto";
import {
  assertCatalogueGrant,
  CatalogueError,
  catalogueFilename,
  parseCatalogueContact,
  parseCatalogueToken,
} from "../src/lib/catalogue-validation";

const details = {
  name: "Asha Rao",
  company: "Example Ltd",
  email: "ASHA@example.com",
  phone: "9876543210",
  consent: true,
  whatsappConsent: true,
};

test("catalogue objects are encrypted and decrypt to the original PDF", () => {
  const pdf = Buffer.from("%PDF-1.4\nPrivate product catalogue\n%%EOF");
  const secret = "test-only-r2-secret";
  const stored = encryptCatalogue(pdf, secret);
  assert.notDeepEqual(stored, pdf);
  assert.equal(stored.includes(pdf), false);
  assert.notDeepEqual(stored, encryptCatalogue(pdf, secret));
  assert.deepEqual(decryptCatalogue(stored, secret), pdf);
  assert.throws(() => decryptCatalogue(stored, "wrong-secret"));
  assert.throws(() => encryptCatalogue(pdf, ""));
});

test("modified, truncated and unencrypted catalogue objects are rejected", () => {
  const pdf = Buffer.from("%PDF-1.4\nPrivate product catalogue\n%%EOF");
  const secret = "test-only-r2-secret";
  const stored = encryptCatalogue(pdf, secret);
  const modified = Buffer.from(stored);
  modified[modified.length - 1] ^= 1;
  assert.throws(() => decryptCatalogue(modified, secret));
  assert.throws(() => decryptCatalogue(stored.subarray(0, 20), secret));
  assert.throws(() => decryptCatalogue(pdf, secret));
});

test("validates contact details before starting email verification", () => {
  assert.deepEqual(parseCatalogueContact(details), {
    name: "Asha Rao",
    company: "Example Ltd",
    email: "asha@example.com",
    phone: "+919876543210",
    whatsappConsent: true,
  });
  for (const consent of [undefined, false, "true", 1])
    assert.throws(
      () => parseCatalogueContact({ ...details, consent }),
      CatalogueError,
    );
  for (const whatsappConsent of [undefined, false, "true", 1])
    assert.throws(
      () => parseCatalogueContact({ ...details, whatsappConsent }),
      CatalogueError,
    );
});

test("normalizes Indian mobile and international WhatsApp numbers", () => {
  for (const [phone, expected] of [
    ["9876543210", "+919876543210"],
    ["98765 43210", "+919876543210"],
    ["+91-98765-43210", "+919876543210"],
    ["+1 (415) 555-0123", "+14155550123"],
    ["442079460958", "+442079460958"],
  ])
    assert.equal(parseCatalogueContact({ ...details, phone }).phone, expected);
});

test("rejects malformed WhatsApp numbers", () => {
  for (const phone of [
    "1234567",
    "+1234567890123456",
    "+0123456789",
    "987654321a",
    "९८७६५४३२१०",
    9876543210,
    null,
    "",
  ]) {
    assert.throws(
      () => parseCatalogueContact({ ...details, phone }),
      CatalogueError,
    );
  }
});

test("still rejects missing and malformed contact details", () => {
  for (const body of [
    { name: " " },
    { company: "" },
    { email: "invalid" },
    { email: "a\r\nb@example.com" },
    { name: "a".repeat(151) },
  ]) {
    assert.throws(
      () => parseCatalogueContact({ ...details, ...body }),
      CatalogueError,
    );
  }
});

test("requires an unguessable request token and safe attachment filenames", () => {
  assert.equal(parseCatalogueToken("a".repeat(64)), "a".repeat(64));
  for (const token of [
    undefined,
    "",
    "approved",
    "a".repeat(63),
    "x".repeat(64),
    {},
    1,
  ])
    assert.throws(() => parseCatalogueToken(token), CatalogueError);
  assert.equal(catalogueFilename('../../test\r\n".PDF'), "-test-.pdf");
  assert.match(catalogueFilename("a".repeat(500)), /^[a-z]{110}\.pdf$/);
});

test("only a verified, unexpired, unused request for the same product permits download", () => {
  const now = new Date("2026-12-02T12:00:00Z");
  const grant = {
    productId: "product-a",
    expiresAt: new Date(now.getTime() + 300000),
    downloadedAt: null,
    emailVerifiedAt: now,
  };
  assert.doesNotThrow(() => assertCatalogueGrant(grant, "product-a", now));
  for (const denied of [
    undefined,
    { ...grant, emailVerifiedAt: null },
    { ...grant, downloadedAt: now },
    { ...grant, expiresAt: now },
    { ...grant, expiresAt: new Date(now.getTime() - 1) },
    { ...grant, productId: "product-b" },
  ]) {
    assert.throws(
      () => assertCatalogueGrant(denied, "product-a", now),
      (error) => error instanceof CatalogueError && error.status === 401,
    );
  }
});

test("email codes are six digits and bound to the request, email and secret", () => {
  for (let index = 0; index < 50; index++)
    assert.match(generateCatalogueCode(), /^\d{6}$/);
  const token = "a".repeat(64),
    email = "qa@example.com",
    code = "012345",
    secret = "test-secret-only";
  const hash = hashCatalogueCode(token, email, code, secret);
  assert.equal(matchesCatalogueCode(hash, token, email, code, secret), true);
  for (const [request, address, digits, key] of [
    ["b".repeat(64), email, code, secret],
    [token, "other@example.com", code, secret],
    [token, email, "999999", secret],
    [token, email, code, "other-secret"],
    [token, email, "12345", secret],
  ]) {
    assert.equal(
      matchesCatalogueCode(hash, request, address, digits, key),
      false,
    );
  }
  assert.equal(
    matchesCatalogueCode("invalid", token, email, code, secret),
    false,
  );
  assert.throws(
    () => hashCatalogueCode(token, email, code, ""),
    CatalogueError,
  );
});

test("Brevo configuration is required and server errors do not expose provider data", async () => {
  assert.throws(() => getBrevoConfig({}), CatalogueError);
  assert.throws(
    () =>
      getBrevoConfig({ BREVO_API_KEY: "test", BREVO_SENDER_EMAIL: "invalid" }),
    CatalogueError,
  );
  const config = getBrevoConfig({
    BREVO_API_KEY: "test-not-live",
    BREVO_SENDER_EMAIL: "sender@example.com",
  });
  const input = {
    email: "qa@example.com",
    name: "QA",
    productTitle: "Test catalogue",
    code: "123456",
    deliveryId: "test-delivery",
  };
  let calls = 0;
  await sendCatalogueCode(input, {
    config,
    fetch: async (url, init) => {
      calls++;
      assert.equal(url, "https://api.brevo.com/v3/smtp/email");
      assert.equal(new Headers(init?.headers).get("api-key"), "test-not-live");
      const body = JSON.parse(String(init?.body));
      assert.deepEqual(body.to, [{ email: input.email, name: input.name }]);
      assert.ok(body.textContent.includes(input.code));
      assert.equal(body.headers.IdempotencyKey, input.deliveryId);
      return Response.json({ messageId: "test-accepted" }, { status: 201 });
    },
  });
  assert.equal(calls, 1);
  for (const status of [400, 401, 403, 429, 500]) {
    await assert.rejects(
      sendCatalogueCode(input, {
        config,
        fetch: async () => new Response("private-provider-detail", { status }),
      }),
      (error) =>
        error instanceof CatalogueError &&
        error.status === 503 &&
        !error.message.includes("private-provider-detail"),
    );
  }
  await assert.rejects(
    sendCatalogueCode(input, { config, fetch: async () => Response.json({}) }),
    CatalogueError,
  );
  await assert.rejects(
    sendCatalogueCode(input, {
      config,
      fetch: async () => {
        throw new Error("private credential data");
      },
    }),
    (error) =>
      error instanceof CatalogueError && !error.message.includes("credential"),
  );
});
