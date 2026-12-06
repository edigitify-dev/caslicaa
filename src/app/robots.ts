import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { isSiteIndexable } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: isSiteIndexable()
      ? {
          userAgent: "*",
          allow: "/",
          disallow: ["/admin", "/api/", "/*?cms-preview=", "/*&cms-preview="],
        }
      : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
