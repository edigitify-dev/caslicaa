import type { NextConfig } from "next";
import imageAliases from "./src/config/image-aliases.json";
import r2Assets from "./src/config/r2-assets.json";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
  {
    protocol: "https",
    hostname: "images.unsplash.com",
  },
];

// Admin uploads already arrive optimized. Static site images stored in R2 still
// use Next's responsive optimizer, with R2 supplying the source files.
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

const assetPaths: Record<string, string> = { ...r2Assets.assets };
for (const [pathname, url] of Object.entries(r2Assets.assets)) {
  if (pathname.endsWith(".webp")) {
    assetPaths[pathname.replace(/\.webp$/, ".png")] ??= url;
  }
}
for (const [original, canonical] of Object.entries(imageAliases)) {
  assetPaths[original] = assetPaths[canonical] ?? canonical;
}

const nextConfig: NextConfig = {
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
