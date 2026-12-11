import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
import test, { before, type TestContext } from "node:test";
import { signToken } from "../src/lib/auth";

const nextHeaders = createRequire(path.resolve("package.json"))(
  "next/headers",
) as { cookies: () => Promise<{ get: () => { value: string } | undefined }> };
let token: string;
let deleteEnquiry: typeof import("../src/app/api/admin/enquiries/[id]/route").DELETE;
let deleteApplication: typeof import("../src/app/api/admin/applications/[id]/route").DELETE;
let downloadResume: typeof import("../src/app/api/admin/applications/[id]/resume/route").GET;
before(async () => {
  process.env.DATABASE_URL =
    "postgresql://test:test@applications.example.com/test";
  token = await signToken({
    adminId: -1,
    email: "admin@example.test",
    name: "Test admin",
  });
  deleteEnquiry = (await import("../src/app/api/admin/enquiries/[id]/route"))
    .DELETE;
  deleteApplication = (
    await import("../src/app/api/admin/applications/[id]/route")
  ).DELETE;
  downloadResume = (
    await import("../src/app/api/admin/applications/[id]/resume/route")
  ).GET;
});
const id = "d3db9023-92ce-45e8-a0f0-7fb2c9769193";
const context = { params: Promise.resolve({ id }) };
const request = () =>
  new Request(`https://casilica.com/api/admin/applications/${id}`, {
    method: "DELETE",
    headers: { origin: "https://casilica.com" },
  });
function session(t: TestContext, signedIn = true) {
  t.mock.method(nextHeaders, "cookies", async () => ({
    get: () => (signedIn ? { value: token } : undefined),
  }));
}
function result(rows: string[][], columns = ["id"]) {
  return Response.json({
    fields: columns.map((name) => ({ name, dataTypeID: 25 })),
    rows,
    rowCount: rows.length,
    command: "SELECT",
  });
}

test("enquiry deletion, application deletion and CV downloads require an admin session", async (t) => {
  session(t, false);
  const transport = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected database access");
  });
  for (const handler of [deleteEnquiry, deleteApplication, downloadResume])
    assert.equal((await handler(request(), context)).status, 401);
  assert.equal(transport.mock.callCount(), 0);
});

test("deletions reject foreign origins and malformed identifiers before touching records", async (t) => {
  session(t);
  const transport = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected deletion");
  });
  for (const handler of [deleteEnquiry, deleteApplication]) {
    const foreign = request();
    foreign.headers.set("origin", "https://other.example");
    assert.equal((await handler(foreign, context)).status, 403);
    assert.equal(
      (await handler(request(), { params: Promise.resolve({ id: "bad" }) }))
        .status,
      400,
    );
  }
  assert.equal(transport.mock.callCount(), 0);
});

test("both delete actions remove only the selected record and acknowledge successful deletion", async (t) => {
  session(t);
  const queries: string[] = [];
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const body = JSON.parse(String(init?.body));
      assert.deepEqual(body.params, [id]);
      queries.push(body.query);
      return result([[id]]);
    },
  );
  for (const handler of [deleteEnquiry, deleteApplication]) {
    const response = await handler(request(), context);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { deleted: true });
    assert.equal(response.headers.get("cache-control"), "private, no-store");
  }
  assert.match(queries[0], /^delete from "enquiries" where/);
  assert.match(queries[1], /^delete from "career_applications" where/);
});

test("missing records and failed deletions never report success", async (t) => {
  session(t);
  t.mock.method(console, "error", () => {});
  let fail = false;
  t.mock.method(globalThis, "fetch", async () => {
    if (fail) throw new Error("private database details");
    return result([]);
  });
  for (const handler of [deleteEnquiry, deleteApplication]) {
    assert.equal((await handler(request(), context)).status, 404);
    fail = true;
    const response = await handler(request(), context);
    assert.equal(response.status, 503);
    const body = await response.json();
    assert.equal(body.deleted, undefined);
    assert.doesNotMatch(body.error, /private database/);
    fail = false;
  }
});

test("private CV download returns the stored file as an attachment to an admin", async (t) => {
  session(t);
  const bytes = Buffer.from("%PDF-1.4\nPrivate test CV");
  t.mock.method(
    globalThis,
    "fetch",
    async (_url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const { query, params } = JSON.parse(String(init?.body));
      assert.match(query, /inner join "career_applications"/);
      assert.equal(params[0], id);
      return result(
        [[bytes.toString("base64"), "Asha_CV.pdf", "application/pdf"]],
        ["content_base64", "resume_filename", "resume_content_type"],
      );
    },
  );
  const response = await downloadResume(request(), context);
  assert.equal(response.status, 200);
  assert.equal(
    response.headers.get("content-disposition"),
    'attachment; filename="Asha_CV.pdf"',
  );
  assert.equal(response.headers.get("cache-control"), "private, no-store");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes);
});
