export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export async function http<T>(input: string, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init);

  if (!res.ok) {
    throw new HttpError(
      res.status,
      `Request to ${input} failed with status ${res.status}`,
    );
  }

  return res.json() as Promise<T>;
}
