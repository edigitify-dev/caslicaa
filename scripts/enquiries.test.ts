import assert from "node:assert/strict";
import test, { before, beforeEach, afterEach } from "node:test";
import { parseEnquiry } from "../src/lib/enquiries-shared";
import { sendEnquiryEmail } from "../src/lib/brevo";

// Use a fake connection and mock its HTTP transport: no database or delivery calls.
let POST: typeof import("../src/app/api/enquiries/route").POST;
before(async () => {
  process.env.DATABASE_URL =
    "postgresql://test:test@enquiries.example.com/test";
  POST = (await import("../src/app/api/enquiries/route")).POST;
});
const settings = ["BREVO_API_KEY", "BREVO_SENDER_EMAIL", "ENQUIRY_SALES_EMAIL"];
const originalSettings = settings.map((key) => process.env[key]);
beforeEach(() => {
  process.env.BREVO_API_KEY = "test-only-key";
  process.env.BREVO_SENDER_EMAIL = "sender@example.com";
  delete process.env.ENQUIRY_SALES_EMAIL;
});
afterEach(() => {
  settings.forEach((key, i) => {
    if (originalSettings[i] === undefined) delete process.env[key];
    else process.env[key] = originalSettings[i];
  });
});
const details = {
  id: "d3db9023-92ce-45e8-a0f0-7fb2c9769193",
  name: " Asha Rao ",
  email: " ASHA@example.com ",
  company: " Example Ltd ",
  phone: "+91 98765 43210",
  topic: "Request a Quote",
  product: "Dehumidifier",
  message: " Need a dry room. ",
  source: "floating",
  pagePath: "/products/dehumidifier",
};
function request(
  body: unknown = details,
  headers: Record<string, string> = {},
) {
  return new Request("https://casilica.com/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}
function databaseResult(rows: string[][] = [], column = "id") {
  return Response.json({
    fields: [{ name: column, dataTypeID: 25 }],
    rows,
    rowCount: rows.length,
    command: "SELECT",
  });
}

test("both forms and product enquiries normalize details and ignore untrusted admin fields", () => {
  for (const source of ["contact", "floating", "product"]) {
    const parsed = parseEnquiry({
      ...details,
      source,
      status: "closed",
      createdAt: "spoofed",
      extra: "ignored",
    });
    assert.equal(parsed.name, "Asha Rao");
    assert.equal(parsed.email, "asha@example.com");
    assert.equal(parsed.message, "Need a dry room.");
    assert.equal(parsed.source, source);
    assert.equal("status" in parsed, false);
    assert.equal("createdAt" in parsed, false);
  }
  assert.equal(
    parseEnquiry({ ...details, phone: "", company: "", product: "" }).phone,
    "",
  );
});

test("invalid contact details, sources, pages and oversized messages are rejected", () => {
  for (const change of [
    { id: "bad" },
    { name: " " },
    { email: "invalid" },
    { phone: "letters" },
    { source: "admin" },
    { pagePath: "//other.example" },
    { pagePath: "https://other.example" },
    { pagePath: "/contact?email=private@example.com" },
    { pagePath: "/contact#private" },
    { message: " " },
    { message: "x".repeat(5001) },
    { company: "x".repeat(201) },
  ])
    assert.throws(() => parseEnquiry({ ...details, ...change }));
  for (const body of [null, [], "text"])
    assert.throws(() => parseEnquiry(body));
});

test("public endpoint validates requests before any storage or delivery call", async (t) => {
  const transport = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected transport");
  });
  for (const [req, status] of [
    [request({ ...details, email: "invalid" }), 400],
    [request(details, { origin: "https://other.example" }), 403],
    [request(details, { "content-type": "text/plain" }), 415],
    [request(details, { "content-length": "32769" }), 413],
    [request({ ...details, extra: "x".repeat(32769) }), 413],
    [
      new Request("https://casilica.com/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: "not json",
      }),
      400,
    ],
  ] as const)
    assert.equal((await POST(req)).status, status);
  assert.equal(transport.mock.callCount(), 0);
});

test("enquiries are saved before emailing all submitted details to Sales", async (t) => {
  const queries: { query: string; params: unknown[] }[] = [];
  const emails: Record<string, unknown>[] = [];
  t.mock.method(
    globalThis,
    "fetch",
    async (url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const body = JSON.parse(String(init?.body));
      if (String(url) === "https://api.brevo.com/v3/smtp/email") {
        assert.equal(queries.length % 3, 0, "Save the enquiry before sending");
        emails.push(body);
        return Response.json({ messageId: "test-accepted" });
      }
      assert.match(String(url), /\/sql$/);
      queries.push(body);
      if (body.query.startsWith("select")) return databaseResult();
      if (body.query.includes('"enquiry_rate_limits"'))
        return databaseResult([["quota"]], "key");
      assert.match(body.query, /^insert into "enquiries"/);
      return databaseResult([[details.id]]);
    },
  );
  for (const source of ["contact", "floating", "product"] as const) {
    const response = await POST(request({ ...details, source }));
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), { ok: true });
    assert.equal(response.headers.get("cache-control"), "private, no-store");
  }
  assert.equal(queries.length, 9);
  assert.equal(emails.length, 3);
  for (const payload of emails) {
    assert.deepEqual(payload.to, [
      { email: "sales@casilica.com", name: "Casilica Sales" },
    ]);
    assert.deepEqual(payload.replyTo, {
      email: "asha@example.com",
      name: "Asha Rao",
    });
    assert.deepEqual(payload.headers, {
      IdempotencyKey: `enquiry-${details.id}`,
    });
    for (const value of [
      "Asha Rao",
      "asha@example.com",
      "Example Ltd",
      details.phone,
      details.topic,
      details.product,
      "Need a dry room.",
      details.pagePath,
      details.id,
    ])
      assert.ok(String(payload.textContent).includes(value));
  }
  assert.match(String(emails[0].textContent), /Source: Contact page/);
  const saved = queries[2];
  for (const value of [
    "Asha Rao",
    "asha@example.com",
    "Need a dry room.",
    "contact",
    details.pagePath,
  ])
    assert.ok(saved.params.includes(value));
  assert.match(saved.query, /on conflict \("id"\) do nothing/);
});

test("email failures preserve the saved enquiry and do not expose private errors", async (t) => {
  for (const failure of [
    "rejected",
    "unconfirmed",
    "network",
    "missing-config",
  ]) {
    if (failure === "missing-config") delete process.env.BREVO_API_KEY;
    const log = t.mock.method(console, "error", () => {});
    let saved = false;
    t.mock.method(
      globalThis,
      "fetch",
      async (url: Parameters<typeof fetch>[0], init?: RequestInit) => {
        const body = JSON.parse(String(init?.body));
        if (String(url).endsWith("/sql")) {
          if (body.query.startsWith("select")) return databaseResult();
          if (body.query.includes('"enquiry_rate_limits"'))
            return databaseResult([["quota"]], "key");
          saved = true;
          return databaseResult([[details.id]]);
        }
        assert.ok(saved);
        if (failure === "network") throw new Error("PRIVATE_PROVIDER_DETAILS");
        if (failure === "rejected")
          return new Response("PRIVATE_PROVIDER_DETAILS", { status: 503 });
        return Response.json({});
      },
    );
    const response = await POST(request());
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), { ok: true });
    assert.ok(saved);
    assert.equal(log.mock.callCount(), 1);
    assert.doesNotMatch(
      JSON.stringify(log.mock.calls),
      /PRIVATE_PROVIDER_DETAILS|asha@example/,
    );
    t.mock.restoreAll();
  }
});

test("a concurrent duplicate insert does not send another Sales notification", async (t) => {
  const transport = t.mock.method(
    globalThis,
    "fetch",
    async (url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      assert.match(String(url), /\/sql$/);
      const body = JSON.parse(String(init?.body));
      if (body.query.includes('"enquiry_rate_limits"'))
        return databaseResult([["quota"]], "key");
      return databaseResult();
    },
  );
  assert.equal((await POST(request())).status, 200);
  assert.equal(transport.mock.callCount(), 3);
});

test("Sales recipient overrides are used and invalid recipients never reach the provider", async (t) => {
  const transport = t.mock.method(
    globalThis,
    "fetch",
    async (_url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const payload = JSON.parse(String(init?.body));
      assert.deepEqual(payload.to, [
        { email: "sales-team@example.com", name: "Casilica Sales" },
      ]);
      return Response.json({ messageId: "test-accepted" });
    },
  );
  process.env.ENQUIRY_SALES_EMAIL = " sales-team@example.com ";
  await sendEnquiryEmail(parseEnquiry(details));
  process.env.ENQUIRY_SALES_EMAIL = "invalid";
  await assert.rejects(sendEnquiryEmail(parseEnquiry(details)), /recipient/);
  assert.equal(transport.mock.callCount(), 1);
});

test("retrying an acknowledged enquiry cannot duplicate it", async (t) => {
  const transport = t.mock.method(
    globalThis,
    "fetch",
    async (_url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      assert.match(JSON.parse(String(init?.body)).query, /^select/);
      return databaseResult([[details.id]]);
    },
  );
  const response = await POST(request());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(transport.mock.callCount(), 1);
});

test("storage failure never shows success or exposes submitted details", async (t) => {
  const log = t.mock.method(console, "error", () => {});
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const { query } = JSON.parse(String(init?.body));
      if (query.startsWith("select")) return databaseResult();
      if (query.includes('"enquiry_rate_limits"'))
        return databaseResult([["quota"]], "key");
      throw new Error("PRIVATE_DATABASE_DETAILS");
    },
  );
  const response = await POST(request());
  assert.equal(response.status, 503);
  const body = await response.json();
  assert.equal(body.ok, undefined);
  assert.doesNotMatch(
    JSON.stringify(body),
    /PRIVATE_DATABASE_DETAILS|asha@example/,
  );
  assert.doesNotMatch(
    JSON.stringify(log.mock.calls),
    /PRIVATE_DATABASE_DETAILS|asha@example/,
  );
});

test("rate limited submissions stop before inserting an enquiry", async (t) => {
  const transport = t.mock.method(
    globalThis,
    "fetch",
    async (_url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const { query } = JSON.parse(String(init?.body));
      assert.ok(!query.startsWith('insert into "enquiries"'));
      return databaseResult();
    },
  );
  assert.equal((await POST(request())).status, 429);
  assert.equal(transport.mock.callCount(), 2);
});
