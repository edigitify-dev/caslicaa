import imageAliases from "@/config/image-aliases.json";
import r2Assets from "@/config/r2-assets.json";

const assetOrigins = new Set(
  Object.values(r2Assets.assets).map((url) => new URL(url).origin),
);

/** R2 site assets are already compressed WebP files; serve them directly. */
export function isR2AssetUrl(source: string): boolean {
  try {
    return assetOrigins.has(new URL(source).origin);
  } catch {
    return false;
  }
}

/** Resolve public image paths after CMS lookup, keeping content keys stable. */
export function resolveAssetUrl(source: string): string {
  if (!source.startsWith("/") || source.startsWith("//")) return source;
  const suffixStart = source.search(/[?#]/);
  const pathname = suffixStart < 0 ? source : source.slice(0, suffixStart);
  const suffix = suffixStart < 0 ? "" : source.slice(suffixStart);
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return source;
  }
  const canonical =
    (imageAliases as Record<string, string>)[decoded] ?? decoded;
  const assets = r2Assets.assets as Record<string, string>;
  const remote =
    assets[canonical] ??
    (canonical.endsWith(".png")
      ? assets[canonical.replace(/\.png$/, ".webp")]
      : undefined);
  return `${remote ?? canonical}${suffix}`;
}
