type DatabaseFetchOptions = {
  fetch?: typeof fetch;
  timeoutMs?: number;
  retryDelayMs?: number;
};

const exhaustedReads = new WeakSet<object>();

export function hasExhaustedDatabaseFetchRetries(error: object) {
  return exhaustedReads.has(error);
}

function isRetryableRead(body: RequestInit["body"]) {
  if (typeof body !== "string") return false;
  try {
    const { query } = JSON.parse(body);
    // Retry only simple reads. Batches, functions, SELECT INTO, locking reads,
    // and all mutations must not be replayed after an ambiguous network error.
    return (
      typeof query === "string" &&
      /^\s*select\b/i.test(query) &&
      !/[;()]/.test(query) &&
      !/\binto\b|\bfor\s+(?:update|share|no\s+key\s+update|key\s+share)\b/i.test(
        query,
      )
    );
  } catch {
    return false;
  }
}

function isTransportError(error: unknown) {
  if (!(error instanceof Error)) return false;
  return (
    (error instanceof TypeError && error.message === "fetch failed") ||
    error.name === "TimeoutError"
  );
}

export function createDatabaseFetch({
  fetch: fetchRequest = (input, init) => fetch(input, init),
  timeoutMs = 5000,
  retryDelayMs = 150,
}: DatabaseFetchOptions = {}): typeof fetch {
  return async (input, init) => {
    const retryable = isRetryableRead(init?.body);
    const callerSignal =
      init?.signal ?? (input instanceof Request ? input.signal : undefined);
    // Create signals per request, never when the shared database client starts.
    const deadline = AbortSignal.timeout(timeoutMs);
    const attempts = retryable ? 2 : 1;

    for (let attempt = 0; attempt < attempts; attempt++) {
      const signal = AbortSignal.any([
        deadline,
        ...(callerSignal ? [callerSignal] : []),
        ...(retryable ? [AbortSignal.timeout(Math.ceil(timeoutMs / 2))] : []),
      ]);
      signal.throwIfAborted();
      try {
        const response = await fetchRequest(input, {
          ...init,
          cache: "no-store",
          signal,
        });
        if (
          attempt === attempts - 1 ||
          ![502, 503, 504].includes(response.status) ||
          deadline.aborted ||
          callerSignal?.aborted
        )
          return response;
        await response.body?.cancel();
      } catch (error) {
        if (retryable && attempt === attempts - 1 && error instanceof Error)
          exhaustedReads.add(error);
        if (
          attempt === attempts - 1 ||
          deadline.aborted ||
          callerSignal?.aborted ||
          !isTransportError(error)
        )
          throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
    }
    throw new Error("Database request failed.");
  };
}
