import assert from "node:assert/strict";
import test from "node:test";
import { createDatabaseFetch } from "../src/db/fetch";
import { withDatabaseReadRetry } from "../src/db/read-retry";

const endpoint = "https://database.example.com/sql";
const read = {
  method: "POST",
  body: JSON.stringify({
    query: 'select "items" from "product_catalogs" where "id" = $1',
    params: ["main"],
  }),
};

test("retries a transient read failure and preserves request options", async () => {
  let calls = 0;
  const databaseFetch = createDatabaseFetch({
    retryDelayMs: 0,
    fetch: async (_input, init) => {
      calls++;
      assert.equal(init?.cache, "no-store");
      assert.equal(init?.body, read.body);
      assert.equal(new Headers(init?.headers).get("test-header"), "preserved");
      if (calls === 1) throw new TypeError("fetch failed");
      return new Response("saved products");
    },
  });
  const response = await databaseFetch(endpoint, {
    ...read,
    headers: { "test-header": "preserved" },
  });
  assert.equal(await response.text(), "saved products");
  assert.equal(calls, 2);
});

test("retries temporary HTTP gateway failures on reads", async () => {
  for (const status of [502, 503, 504]) {
    let calls = 0;
    const databaseFetch = createDatabaseFetch({
      retryDelayMs: 0,
      fetch: async () =>
        new Response(null, { status: ++calls === 1 ? status : 200 }),
    });
    assert.equal((await databaseFetch(endpoint, read)).status, 200);
    assert.equal(calls, 2);
  }
});

test("persistent connection failures stop after one retry", async () => {
  let calls = 0;
  const error = new TypeError("fetch failed");
  const databaseFetch = createDatabaseFetch({
    retryDelayMs: 0,
    fetch: async () => {
      calls++;
      throw error;
    },
  });
  await assert.rejects(
    databaseFetch(endpoint, read),
    (actual) => actual === error,
  );
  assert.equal(calls, 2);
});

test("never retries writes, batches, functions, or ambiguous SQL", async () => {
  for (const body of [
    { query: 'insert into "products" values ($1)' },
    { query: 'update "products" set "title" = $1' },
    { query: 'delete from "products"' },
    { queries: [{ query: 'select "id" from "products"' }] },
    { query: "select nextval('sequence')" },
    { query: 'select "id" into "copy" from "products"' },
    { query: 'select "id" from "products" for update' },
    { query: 'select "id" from "products"; delete from "products"' },
    { query: 'with removed as (delete from "products") select * from removed' },
  ]) {
    let calls = 0;
    const databaseFetch = createDatabaseFetch({
      retryDelayMs: 0,
      fetch: async () => {
        calls++;
        throw new TypeError("fetch failed");
      },
    });
    await assert.rejects(
      databaseFetch(endpoint, { method: "POST", body: JSON.stringify(body) }),
    );
    assert.equal(calls, 1, JSON.stringify(body));
  }
});

test("does not retry mutation HTTP errors or query/authentication errors", async () => {
  for (const [body, status] of [
    [read.body, 400],
    [read.body, 401],
    [JSON.stringify({ query: 'update "products" set "title" = $1' }), 503],
  ] as const) {
    let calls = 0;
    const databaseFetch = createDatabaseFetch({
      fetch: async () => {
        calls++;
        return new Response(null, { status });
      },
    });
    assert.equal(
      (await databaseFetch(endpoint, { ...read, body })).status,
      status,
    );
    assert.equal(calls, 1);
  }
});

test("respects caller cancellation without retrying", async () => {
  const controller = new AbortController();
  let calls = 0;
  const databaseFetch = createDatabaseFetch({
    fetch: async () => {
      calls++;
      controller.abort();
      throw new TypeError("fetch failed");
    },
  });
  await assert.rejects(
    databaseFetch(endpoint, { ...read, signal: controller.signal }),
  );
  assert.equal(calls, 1);
});

test("hung reads are aborted within a shared deadline and retried at most once", async () => {
  const signals: AbortSignal[] = [];
  const databaseFetch = createDatabaseFetch({
    timeoutMs: 80,
    retryDelayMs: 0,
    fetch: async (_input, init) =>
      new Promise((_resolve, reject) => {
        const signal = init!.signal!;
        signals.push(signal);
        const keepAlive = setTimeout(
          () => reject(new Error("Request did not time out")),
          1000,
        );
        signal.addEventListener(
          "abort",
          () => {
            clearTimeout(keepAlive);
            reject(signal.reason);
          },
          { once: true },
        );
      }),
  });
  await assert.rejects(databaseFetch(endpoint, read), { name: "TimeoutError" });
  assert.equal(signals.length, 2);
  assert.ok(signals.every((signal) => signal.aborted));
});

test("fresh requests receive fresh signals, without caching previous responses", async () => {
  const signals: AbortSignal[] = [];
  const databaseFetch = createDatabaseFetch({
    fetch: async (_input, init) => {
      signals.push(init!.signal!);
      return new Response(String(signals.length));
    },
  });
  assert.equal(await (await databaseFetch(endpoint, read)).text(), "1");
  assert.equal(await (await databaseFetch(endpoint, read)).text(), "2");
  assert.notEqual(signals[0], signals[1]);
  assert.ok(signals.every((signal) => !signal.aborted));
});

test("unrelated fetch errors propagate without retrying", async () => {
  let calls = 0;
  const error = new TypeError("Invalid URL");
  const databaseFetch = createDatabaseFetch({
    fetch: async () => {
      calls++;
      throw error;
    },
  });
  await assert.rejects(
    databaseFetch(endpoint, read),
    (actual) => actual === error,
  );
  assert.equal(calls, 1);
});

test("query-level read retries do not multiply exhausted transport retries", async () => {
  let calls = 0;
  const databaseFetch = createDatabaseFetch({
    retryDelayMs: 0,
    fetch: async () => {
      calls++;
      throw new TypeError("fetch failed");
    },
  });
  await assert.rejects(
    withDatabaseReadRetry(async () => {
      try {
        return await databaseFetch(endpoint, read);
      } catch (sourceError) {
        // Match the Drizzle -> Neon -> native fetch error chain.
        throw new Error("Failed query", {
          cause: Object.assign(new Error("Error connecting to database"), {
            sourceError,
          }),
        });
      }
    }),
  );
  assert.equal(calls, 2);
});
