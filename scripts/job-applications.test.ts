import assert from "node:assert/strict";
import test, { afterEach, beforeEach } from "node:test";
import { POST } from "../src/app/api/applications/route";

const resumeBytes = Buffer.from("%PDF-1.4\nTest resume\n%%EOF");
const originalApiKey = process.env.BREVO_API_KEY;
const originalSender = process.env.BREVO_SENDER_EMAIL;

beforeEach(() => {
  process.env.BREVO_API_KEY = "test-only-key";
  process.env.BREVO_SENDER_EMAIL = "sender@example.com";
});

afterEach(() => {
  if (originalApiKey === undefined) delete process.env.BREVO_API_KEY;
  else process.env.BREVO_API_KEY = originalApiKey;
  if (originalSender === undefined) delete process.env.BREVO_SENDER_EMAIL;
  else process.env.BREVO_SENDER_EMAIL = originalSender;
});

function application(overrides: Record<string, string | File> = {}) {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    name: " Asha Rao ",
    email: " asha@example.com ",
    phone: "9876543210",
    jobSlug: "design-engineer",
    jobTitle: "Design Engineer",
    message: "Five years of engineering experience.",
    resume: new File([resumeBytes], "Asha CV.pdf", { type: "application/pdf" }),
    ...overrides,
  })) {
    form.set(key, value);
  }
  return new Request("https://casilica.com/api/applications", {
    method: "POST",
    body: form,
  });
}

test("career submissions email HR with applicant details, reply-to and the original resume", async (t) => {
  const send = t.mock.method(
    globalThis,
    "fetch",
    async (url: Parameters<typeof fetch>[0], init?: RequestInit) => {
      assert.equal(url, "https://api.brevo.com/v3/smtp/email");
      const payload = JSON.parse(String(init?.body));
      assert.deepEqual(payload.to, [
        { email: "hr@casilica.com", name: "Casilica HR" },
      ]);
      assert.deepEqual(payload.replyTo, {
        email: "asha@example.com",
        name: "Asha Rao",
      });
      assert.equal(payload.sender.email, "sender@example.com");
      assert.match(payload.subject, /Design Engineer.*Asha Rao/);
      assert.match(payload.textContent, /9876543210/);
      assert.match(payload.textContent, /Five years of engineering experience/);
      assert.equal(payload.attachment[0].name, "Asha_CV.pdf");
      assert.deepEqual(
        Buffer.from(payload.attachment[0].content, "base64"),
        resumeBytes,
      );
      return Response.json({ messageId: "test-accepted" }, { status: 201 });
    },
  );
  const response = await POST(application());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(send.mock.callCount(), 1);
});

test("failed or unconfirmed email sends never acknowledge an application", async (t) => {
  for (const outcome of ["rejected", "unconfirmed", "network"]) {
    const send = t.mock.method(globalThis, "fetch", async () => {
      if (outcome === "network") throw new Error("private provider details");
      if (outcome === "rejected")
        return new Response("private provider details", { status: 503 });
      return Response.json({});
    });
    const response = await POST(application());
    assert.equal(response.status, 503);
    const body = await response.json();
    assert.equal(body.ok, undefined);
    assert.match(body.error, /hr@casilica.com/);
    assert.doesNotMatch(body.error, /private provider details/);
    send.mock.restore();
  }
});

test("missing email configuration returns a retryable error without sending", async (t) => {
  delete process.env.BREVO_API_KEY;
  const send = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected email send");
  });
  assert.equal((await POST(application())).status, 503);
  assert.equal(send.mock.callCount(), 0);
});

test("invalid contact details and resumes are rejected before sending", async (t) => {
  const send = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unexpected email send");
  });
  const invalidApplications: Record<string, string | File>[] = [
    { name: " " },
    { email: "invalid" },
    { jobTitle: "" },
    { jobTitle: "Engineer\r\nInjected header" },
    { resume: "not a file" },
    { resume: new File([], "empty.pdf") },
    { resume: new File(["script"], "resume.exe") },
    { resume: new File([new Uint8Array(5 * 1024 * 1024 + 1)], "large.pdf") },
  ];
  for (const overrides of invalidApplications) {
    assert.equal((await POST(application(overrides))).status, 400);
  }
  assert.equal(send.mock.callCount(), 0);
});

test("malformed form bodies return a validation error", async () => {
  const request = new Request("https://casilica.com/api/applications", {
    method: "POST",
    body: "not a form",
  });
  assert.equal((await POST(request)).status, 400);
});
