import assert from "node:assert/strict";
import test, {
  before,
  afterEach,
  beforeEach,
  type TestContext,
} from "node:test";
import { resumeContentType } from "../src/lib/applications-shared";

let POST: typeof import("../src/app/api/applications/route").POST;
before(async () => {
  process.env.DATABASE_URL =
    "postgresql://test:test@applications.example.com/test";
  POST = (await import("../src/app/api/applications/route")).POST;
});
const id = "d3db9023-92ce-45e8-a0f0-7fb2c9769193";
const resumeBytes = Buffer.from("%PDF-1.4\nTest resume\n%%EOF");
const originalApiKey = process.env.BREVO_API_KEY;
const originalSender = process.env.BREVO_SENDER_EMAIL;
const originalRecipient = process.env.CAREERS_HR_EMAIL;
beforeEach(() => {
  process.env.BREVO_API_KEY = "test-only-key";
  process.env.BREVO_SENDER_EMAIL = "sender@example.com";
  delete process.env.CAREERS_HR_EMAIL;
});
afterEach(() => {
  if (originalApiKey === undefined) delete process.env.BREVO_API_KEY;
  else process.env.BREVO_API_KEY = originalApiKey;
  if (originalSender === undefined) delete process.env.BREVO_SENDER_EMAIL;
  else process.env.BREVO_SENDER_EMAIL = originalSender;
  if (originalRecipient === undefined) delete process.env.CAREERS_HR_EMAIL;
  else process.env.CAREERS_HR_EMAIL = originalRecipient;
});

function application(overrides: Record<string, string | File> = {}) {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    id,
    name: " Asha Rao ",
    email: " asha@example.com ",
    phone: "9876543210",
    jobSlug: "design-engineer",
    jobTitle: "Design Engineer",
    message: "Five years of engineering experience.",
    resume: new File([resumeBytes], "Asha CV.pdf", { type: "application/pdf" }),
    ...overrides,
  }))
    form.set(key, value);
  return new Request("https://casilica.com/api/applications", {
    method: "POST",
    body: form,
  });
}
function result(rows: string[][] = [], column = "id") {
  return {
    fields: [{ name: column, dataTypeID: 25 }],
    rows,
    rowCount: rows.length,
    command: "SELECT",
  };
}
function transport(
  t: TestContext,
  options: {
    existing?: boolean;
    failStorage?: boolean;
    email?: "rejected" | "unconfirmed" | "network";
  } = {},
) {
  const database: {
    query?: string;
    params?: unknown[];
    queries?: { query: string; params: unknown[] }[];
  }[] = [];
  const emails: Record<string, unknown>[] = [];
  t.mock.method(console, "error", () => {});
  t.mock.method(
    globalThis,
    "fetch",
    async (url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const body = JSON.parse(String(init?.body));
      if (String(url).endsWith("/sql")) {
        database.push(body);
        if (body.queries) {
          if (options.failStorage) throw new Error("private storage details");
          assert.equal(body.queries.length, 2);
          assert.match(
            body.queries[0].query,
            /^insert into "career_applications"/,
          );
          assert.match(
            body.queries[1].query,
            /^insert into "career_application_resumes"/,
          );
          return Response.json({ results: [result([[id]]), result()] });
        }
        if (body.query.startsWith("select"))
          return Response.json(result(options.existing ? [[id]] : []));
        assert.match(body.query, /^update "career_applications"/);
        return Response.json(result());
      }
      assert.equal(url, "https://api.brevo.com/v3/smtp/email");
      assert.ok(
        database.some((request) => request.queries),
        "Application and CV must be saved before email",
      );
      emails.push(body);
      if (options.email === "network")
        throw new Error("private provider details");
      if (options.email === "rejected")
        return new Response("private provider details", { status: 503 });
      if (options.email === "unconfirmed") return Response.json({});
      return Response.json({ messageId: "test-accepted" }, { status: 201 });
    },
  );
  return { database, emails };
}

test("career submissions save applicant details and original CV together, then notify HR", async (t) => {
  const { database, emails } = transport(t);
  const response = await POST(application());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  const batch = database.find((request) => request.queries)!.queries!;
  for (const value of [
    "Asha Rao",
    "asha@example.com",
    "9876543210",
    "design-engineer",
    "Design Engineer",
    "Five years of engineering experience.",
    "Asha_CV.pdf",
  ])
    assert.ok(batch[0].params.includes(value));
  assert.ok(batch[1].params.includes(resumeBytes.toString("base64")));
  const payload = emails[0] as {
    to: unknown;
    replyTo: unknown;
    attachment: { name: string; content: string }[];
  };
  assert.deepEqual(payload.to, [
    { email: "hr@casilica.com", name: "Casilica HR" },
  ]);
  assert.deepEqual(payload.replyTo, {
    email: "asha@example.com",
    name: "Asha Rao",
  });
  assert.equal(payload.attachment[0].name, "Asha_CV.pdf");
  assert.deepEqual(
    Buffer.from(payload.attachment[0].content, "base64"),
    resumeBytes,
  );
  assert.equal(database.length, 3);
  assert.ok(database[2].params?.includes("sent"));
});

test("HR email failure does not lose an application already saved in the CMS", async (t) => {
  for (const email of ["rejected", "unconfirmed", "network"] as const) {
    const { database } = transport(t, { email });
    assert.equal((await POST(application())).status, 200);
    assert.ok(database.at(-1)?.params?.includes("failed"));
    t.mock.restoreAll();
  }
});

test("the configured HR recipient receives applications", async (t) => {
  process.env.CAREERS_HR_EMAIL = "recruitment@example.com";
  const { emails } = transport(t);
  assert.equal((await POST(application())).status, 200);
  assert.deepEqual(emails[0].to, [
    { email: "recruitment@example.com", name: "Casilica HR" },
  ]);
});

test("missing email configuration still saves the application for HR in the CMS", async (t) => {
  delete process.env.BREVO_API_KEY;
  const { database, emails } = transport(t);
  assert.equal((await POST(application())).status, 200);
  assert.equal(emails.length, 0);
  assert.ok(database.at(-1)?.params?.includes("failed"));
});

test("storage failures return an error without emailing HR or claiming success", async (t) => {
  const { emails } = transport(t, { failStorage: true });
  const response = await POST(application());
  assert.equal(response.status, 503);
  const body = await response.json();
  assert.equal(body.ok, undefined);
  assert.doesNotMatch(body.error, /private storage/);
  assert.equal(emails.length, 0);
});

test("retrying the same application never stores or emails it twice", async (t) => {
  const { database, emails } = transport(t, { existing: true });
  assert.equal((await POST(application())).status, 200);
  assert.equal(database.length, 1);
  assert.equal(emails.length, 0);
});

test("invalid details, references, file contents and oversized resumes are rejected", async (t) => {
  const send = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected transport");
  });
  const invalid: Record<string, string | File>[] = [
    { id: "bad" },
    { name: " " },
    { email: "invalid" },
    { phone: "letters" },
    { jobTitle: "" },
    { jobSlug: "../unsafe" },
    { jobTitle: "Engineer\r\nInjected header" },
    { message: "x".repeat(5001) },
    { resume: "not a file" },
    { resume: new File([], "empty.pdf") },
    { resume: new File(["script"], "resume.exe") },
    { resume: new File(["not a pdf"], "resume.pdf") },
    { resume: new File([new Uint8Array(5 * 1024 * 1024 + 1)], "large.pdf") },
  ];
  for (const overrides of invalid)
    assert.equal((await POST(application(overrides))).status, 400);
  assert.equal(send.mock.callCount(), 0);
});

test("resume extension must match the document signature", () => {
  assert.equal(resumeContentType("CV.pdf", resumeBytes), "application/pdf");
  assert.equal(
    resumeContentType(
      "CV.doc",
      Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]),
    ),
    "application/msword",
  );
  assert.match(
    resumeContentType("CV.docx", Buffer.from([0x50, 0x4b, 0x03, 0x04])),
    /wordprocessingml/,
  );
  assert.throws(() => resumeContentType("CV.doc", resumeBytes));
});

test("malformed forms, foreign origins and oversized requests are rejected", async () => {
  assert.equal(
    (
      await POST(
        new Request("https://casilica.com/api/applications", {
          method: "POST",
          body: "not a form",
        }),
      )
    ).status,
    400,
  );
  const foreign = application();
  foreign.headers.set("origin", "https://other.example");
  assert.equal((await POST(foreign)).status, 403);
  const oversized = application();
  oversized.headers.set("content-length", "6000000");
  assert.equal((await POST(oversized)).status, 413);
});
