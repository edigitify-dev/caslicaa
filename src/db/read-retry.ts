import { setTimeout } from "node:timers/promises";
import { hasExhaustedDatabaseFetchRetries } from "./fetch";

function isConnectionFailure(
  error: unknown,
  seen = new Set<unknown>(),
): boolean {
  if (!error || typeof error !== "object" || seen.has(error)) return false;
  // The transport already applied its bounded retry; do not multiply attempts.
  if (hasExhaustedDatabaseFetchRetries(error)) return false;
  seen.add(error);
  const detail = error as {
    message?: string;
    code?: string;
    cause?: unknown;
    sourceError?: unknown;
  };
  return (
    (error instanceof TypeError && detail.message === "fetch failed") ||
    [
      "ECONNRESET",
      "ECONNREFUSED",
      "ETIMEDOUT",
      "EAI_AGAIN",
      "ENOTFOUND",
      "UND_ERR_CONNECT_TIMEOUT",
      "UND_ERR_SOCKET",
    ].includes(detail.code ?? "") ||
    isConnectionFailure(detail.cause, seen) ||
    isConnectionFailure(detail.sourceError, seen)
  );
}

/** Retry reads only: a failed write may already have committed on the server. */
export async function withDatabaseReadRetry<T>(
  read: () => Promise<T>,
): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await read();
    } catch (error) {
      if (attempt >= 2 || !isConnectionFailure(error)) throw error;
      await setTimeout(attempt === 0 ? 250 : 750);
    }
  }
}
