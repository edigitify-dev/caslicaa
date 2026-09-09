import type { NextConfig } from "next";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
  {
    protocol: "https",
    hostname: "images.unsplash.com",
  },
];

// R2-hosted uploads are rendered with `unoptimized` (see ContentImage), so this
// allowlist entry only exists as a fallback for direct <Image> usage.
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

const nextConfig: NextConfig = {
  images: {
    remotePatterns,
    formats: ["image/webp"],
    minimumCacheTTL: 2678400, // 31 days — public/ images only change on redeploy
  },
};

export default nextConfig;
