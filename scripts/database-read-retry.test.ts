import assert from "node:assert/strict";
import test from "node:test";
import { withDatabaseReadRetry } from "../src/db/read-retry";

function connectionError() {
  const neon = Object.assign(new Error("Error connecting to database"), {
    sourceError: new TypeError("fetch failed", {
      cause: Object.assign(new Error("Connection timed out"), {
        code: "UND_ERR_CONNECT_TIMEOUT",
      }),
    }),
  });
  return new Error("Failed query", { cause: neon });
}

test("recovers a product read after a wrapped Neon connection failure", async () => {
  let attempts = 0;
  const record = { revision: 7, items: [] };
  const result = await withDatabaseReadRetry(async () => {
    if (++attempts < 3) throw connectionError();
    return record;
  });
  assert.equal(result, record);
  assert.equal(attempts, 3);
});

test("stops after three failed reads and preserves the storage error", async () => {
  let attempts = 0;
  const error = connectionError();
  await assert.rejects(
    withDatabaseReadRetry(async () => {
      attempts++;
      throw error;
    }),
    (received) => received === error,
  );
  assert.equal(attempts, 3);
});

test("does not retry schema, authentication or revision errors", async () => {
  for (const code of ["42P01", "28P01", "23505"]) {
    let attempts = 0;
    const error = new Error("Failed query", {
      cause: Object.assign(new Error("Database rejected query"), { code }),
    });
    await assert.rejects(
      withDatabaseReadRetry(async () => {
        attempts++;
        throw error;
      }),
      (received) => received === error,
    );
    assert.equal(attempts, 1);
  }
});
