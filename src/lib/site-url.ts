export const DEFAULT_SITE_ORIGIN = "https://casilica.com";

/** Never publish local development addresses as canonical production URLs. */
export function resolveSiteOrigin(value = process.env.NEXT_PUBLIC_SITE_URL) {
  try {
    const url = new URL(value ?? DEFAULT_SITE_ORIGIN);
    if (
      !/^https?:$/.test(url.protocol) ||
      url.username ||
      url.password ||
      /^(localhost|127(?:\.\d+){3}|\[::1\]|0\.0\.0\.0)$/.test(url.hostname) ||
      /\.(?:local|test)$/.test(url.hostname)
    )
      return DEFAULT_SITE_ORIGIN;
    return url.origin;
  } catch {
    return DEFAULT_SITE_ORIGIN;
  }
}

export function isSiteIndexable() {
  return (
    process.env.VERCEL_ENV !== "preview" && process.env.SITE_NOINDEX !== "true"
  );
}
