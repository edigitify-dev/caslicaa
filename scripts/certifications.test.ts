import assert from "node:assert/strict";
import test from "node:test";
import {
  parseCertificationsRecord,
  publishedCertificates,
  certificateDate,
  type Certificate,
} from "../src/lib/certifications-shared";

const certificate: Certificate = {
  id: "quality",
  title: " Quality certificate ",
  issuer: "Issuer",
  number: "REF-001",
  description: "Scope of certification.",
  image: "/certificates/quality.webp",
  document: "",
  issuedOn: "2026-01-01",
  expiresOn: "2027-01-01",
  published: true,
};

test("image and PDF certificates round-trip with metadata and preserve display order", () => {
  const result = parseCertificationsRecord({
    items: [
      certificate,
      {
        ...certificate,
        id: "pdf",
        image: "",
        document: "https://cdn.example.com/certificate.pdf",
      },
    ],
    revision: 5,
  });
  assert.equal(result.items[0].title, "Quality certificate");
  assert.equal(result.items[1].id, "pdf");
  assert.deepEqual(
    parseCertificationsRecord(JSON.parse(JSON.stringify(result))),
    result,
  );
  assert.equal(certificateDate("2026-01-01"), "1 Jan 2026");
});

test("drafts never appear publicly and removing every certificate stays empty", () => {
  const record = parseCertificationsRecord({
    items: [certificate, { ...certificate, id: "draft", published: false }],
    revision: 1,
  });
  assert.deepEqual(
    publishedCertificates(record).map((item) => item.id),
    ["quality"],
  );
  assert.deepEqual(publishedCertificates({ items: [], revision: 2 }), []);
});

test("requires a title, document or image, unique IDs and a valid revision", () => {
  for (const change of [
    { title: " " },
    { image: "", document: "" },
    { id: "../bad" },
    { published: "yes" },
    { title: "x".repeat(181) },
    { description: "x".repeat(1501) },
  ])
    assert.throws(() =>
      parseCertificationsRecord({
        items: [{ ...certificate, ...change }],
        revision: 0,
      }),
    );
  assert.throws(() =>
    parseCertificationsRecord({
      items: [certificate, certificate],
      revision: 0,
    }),
  );
  for (const revision of [-1, 0.5, "1", null])
    assert.throws(() => parseCertificationsRecord({ items: [], revision }));
});

test("rejects unsafe image and PDF URLs before publication", () => {
  for (const value of [
    "javascript:alert(1)",
    "//evil.example/file",
    "/\\evil.example/file",
    "http://example.com/file",
    "https://user:pass@example.com/file",
    "https://example.com/\nfile",
    "data:text/html,test",
  ])
    for (const field of ["image", "document"])
      assert.throws(() =>
        parseCertificationsRecord({
          items: [{ ...certificate, [field]: value }],
          revision: 0,
        }),
      );
});

test("rejects impossible dates and inverted validity periods; dates can be omitted", () => {
  for (const change of [
    { issuedOn: "2026-02-30" },
    { expiresOn: "2025-01-01" },
    { issuedOn: "bad" },
  ])
    assert.throws(() =>
      parseCertificationsRecord({
        items: [{ ...certificate, ...change }],
        revision: 0,
      }),
    );
  assert.doesNotThrow(() =>
    parseCertificationsRecord({
      items: [{ ...certificate, issuedOn: "", expiresOn: "" }],
      revision: 0,
    }),
  );
});
