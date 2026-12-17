import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
import test, { before } from "node:test";
import { build } from "esbuild";
import { NextRequest } from "next/server";
import { signToken } from "../src/lib/auth";

const require = createRequire(path.resolve("package.json"));
let signedIn = true;
let token = "";
const invalidated: string[] = [];
let api: typeof import("../src/app/api/admin/certifications/route");

before(async () => {
  process.env.DATABASE_URL =
    "postgresql://test:test@certificates.example.test/test";
  token = await signToken({
    adminId: -1,
    email: "admin@example.test",
    name: "Test Admin",
  });
  // Bundle the real route and storage code. Only Next's request context and
  // cache invalidation are supplied here; database HTTP requests are mocked below.
  const output = await build({
    entryPoints: ["src/app/api/admin/certifications/route.ts"],
    bundle: true,
    platform: "node",
    format: "cjs",
    packages: "external",
    write: false,
    alias: {
      "server-only": require.resolve("next/dist/compiled/server-only/empty.js"),
    },
  });
  const routeModule = { exports: {} };
  const runtimeRequire = (id: string) => {
    if (id === "next/headers")
      return {
        cookies: async () => ({
          get: () => (signedIn ? { value: token } : undefined),
        }),
      };
    if (id === "next/cache")
      return { revalidatePath: (value: string) => invalidated.push(value) };
    return require(id);
  };
  new Function("require", "module", "exports", output.outputFiles[0].text)(
    runtimeRequire,
    routeModule,
    routeModule.exports,
  );
  api = routeModule.exports as typeof api;
});

const item = {
  id: "quality",
  title: "Quality",
  issuer: "Issuer",
  number: "REF-1",
  description: "",
  image: "/certificate.webp",
  document: "",
  issuedOn: "",
  expiresOn: "",
  published: true,
};
function request(
  items = [item],
  revision = 0,
  origin = "https://casilica.com",
) {
  return new NextRequest("https://casilica.com/api/admin/certifications", {
    method: "PUT",
    headers: { "Content-Type": "application/json", origin },
    body: JSON.stringify({ items, revision }),
  });
}
function result(items: unknown[], revision: number, present = true) {
  return Response.json({
    fields: [
      { name: "id", dataTypeID: 25 },
      { name: "items", dataTypeID: 114 },
      { name: "revision", dataTypeID: 23 },
      { name: "updated_at", dataTypeID: 1114 },
    ],
    rows: present
      ? [
          [
            "main",
            JSON.stringify(items),
            String(revision),
            "2026-12-17 00:00:00",
          ],
        ]
      : [],
    rowCount: present ? 1 : 0,
    command: "SELECT",
  });
}

test("reading and changing certificates require an authenticated administrator", async (t) => {
  signedIn = false;
  const transport = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected database access");
  });
  try {
    assert.equal((await api.GET()).status, 401);
    assert.equal((await api.PUT(request())).status, 401);
    assert.equal(transport.mock.callCount(), 0);
  } finally {
    signedIn = true;
  }
});

test("foreign origins and invalid certificate data cannot reach storage", async (t) => {
  const transport = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected database access");
  });
  assert.equal(
    (await api.PUT(request([item], 0, "https://other.example"))).status,
    403,
  );
  assert.equal(
    (await api.PUT(request([{ ...item, image: "javascript:alert(1)" }])))
      .status,
    400,
  );
  assert.equal(transport.mock.callCount(), 0);
});

test("admins can create, edit, unpublish, reorder and remove certificates with revision checks", async (t) => {
  const collections = [
    [item],
    [{ ...item, title: "Updated quality", published: false }],
    [{ ...item, id: "second" }, item],
    [],
  ];
  let index = 0;
  const queries: string[] = [];
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: unknown, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body));
      queries.push(body.query);
      assert.ok(
        body.params.some(
          (value: unknown) =>
            typeof value === "string" &&
            value === JSON.stringify(collections[index]),
        ),
      );
      return result(collections[index], index + 1);
    },
  );
  for (index = 0; index < collections.length; index++) {
    const response = await api.PUT(request(collections[index], index));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      items: collections[index],
      revision: index + 1,
    });
    assert.equal(response.headers.get("cache-control"), "private, no-store");
  }
  assert.match(queries[0], /on conflict.*do update.*where/i);
  assert.match(queries[1], /where.*"revision" =/i);
  assert.deepEqual(invalidated, Array(4).fill("/certifications"));
});

test("stale saves return a conflict without invalidating the public page", async (t) => {
  t.mock.method(globalThis, "fetch", async () => result([], 0, false));
  const count = invalidated.length;
  assert.equal((await api.PUT(request([item], 8))).status, 409);
  assert.equal(invalidated.length, count);
});

test("admin reads include drafts and a missing collection starts empty", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    result([{ ...item, published: false }], 5),
  );
  const response = await api.GET();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    items: [{ ...item, published: false }],
    revision: 5,
  });
  t.mock.restoreAll();
  t.mock.method(globalThis, "fetch", async () => result([], 0, false));
  assert.deepEqual(await (await api.GET()).json(), { items: [], revision: 0 });
});
