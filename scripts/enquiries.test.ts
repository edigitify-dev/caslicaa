import assert from "node:assert/strict";
import test, { before } from "node:test";
import { parseEnquiry } from "../src/lib/enquiries-shared";

// Use a fake connection and mock its HTTP transport: no database or delivery calls.
let POST: typeof import("../src/app/api/enquiries/route").POST;
before(async () => {
  process.env.DATABASE_URL =
    "postgresql://test:test@enquiries.example.com/test";
  POST = (await import("../src/app/api/enquiries/route")).POST;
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

test("successful enquiries are stored with their source and only acknowledge persistence", async (t) => {
  const queries: { query: string; params: unknown[] }[] = [];
  t.mock.method(
    globalThis,
    "fetch",
    async (url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      assert.match(String(url), /\/sql$/);
      const body = JSON.parse(String(init?.body));
      queries.push(body);
      if (body.query.startsWith("select")) return databaseResult();
      if (body.query.includes('"enquiry_rate_limits"'))
        return databaseResult([["quota"]], "key");
      assert.match(body.query, /^insert into "enquiries"/);
      return databaseResult();
    },
  );
  const response = await POST(request());
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(response.headers.get("cache-control"), "private, no-store");
  assert.equal(queries.length, 3);
  const saved = queries[2];
  for (const value of [
    "Asha Rao",
    "asha@example.com",
    "Need a dry room.",
    "floating",
    details.pagePath,
  ])
    assert.ok(saved.params.includes(value));
  assert.match(saved.query, /on conflict \("id"\) do nothing/);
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
