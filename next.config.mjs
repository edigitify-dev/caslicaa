import { createRequire } from "node:module";

// Load configuration without SWC: older Linux hosts need its WASM fallback.
const require = createRequire(import.meta.url);
const imageAliases = require("./src/config/image-aliases.json");
const r2Assets = require("./src/config/r2-assets.json");
const legacyRedirects = require("./src/config/legacy-redirects.json");

/** @type {NonNullable<import("next").NextConfig["images"]>["remotePatterns"]} */
const remotePatterns = [
  {
    protocol: "https",
    hostname: "images.unsplash.com",
  },
];

// R2 images are served directly by CmsImage because they are already optimized.
// Keep these origins allowed for other callers of next/image.
if (process.env.R2_PUBLIC_URL) {
  try {
    const { protocol, hostname } = new URL(process.env.R2_PUBLIC_URL);
    if (protocol === "https:") {
      remotePatterns.push({ protocol: "https", hostname });
    }
  } catch {
    // R2_PUBLIC_URL not set to a real URL yet — skip.
  }
}

// The manifest also enables local builds without copying production credentials.
for (const origin of new Set(
  Object.values(r2Assets.assets).map((url) => new URL(url).origin),
)) {
  const { hostname } = new URL(origin);
  if (!remotePatterns.some((pattern) => pattern.hostname === hostname)) {
    remotePatterns.push({ protocol: "https", hostname });
  }
}

/** @type {Record<string, string>} */
const assetPaths = { ...r2Assets.assets };
for (const [pathname, url] of Object.entries(r2Assets.assets)) {
  if (pathname.endsWith(".webp")) {
    assetPaths[pathname.replace(/\.webp$/, ".png")] ??= url;
  }
}
for (const [original, canonical] of Object.entries(imageAliases)) {
  assetPaths[original] = assetPaths[canonical] ?? canonical;
}

/** @type {import("next").NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      ...legacyRedirects.map((redirect) => ({ ...redirect, permanent: true })),
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.casilica.com" }],
        destination: "https://casilica.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:path*",
        has: [{ type: "query", key: "cms-preview" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // Preserve public and legacy PNG URLs, fetching their sources from R2.
  // New local files take priority until they are synced to the manifest.
  async rewrites() {
    return [
      ...Object.entries(assetPaths).flatMap(([original, destination]) =>
        [
          ...new Set([
            encodeURI(original),
            original.split("/").map(encodeURIComponent).join("/"),
          ]),
        ].map((source) => ({
          source: source.replace(/[()*+?:{}[\]\\]/g, "\\$&"),
          destination,
        })),
      ),
      { source: "/:path+.png", destination: "/:path+.webp" },
    ];
  },
  images: {
    remotePatterns,
    formats: ["image/webp"],
    minimumCacheTTL: 2678400, // 31 days — R2 site assets use immutable hash URLs
  },
};

export default nextConfig;
