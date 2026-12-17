import { seoPages } from "@/config/seo-pages";
import { detailPageSchema } from "@/lib/seo-schemas";
import { pageSchema } from "@/lib/seo";
import { JsonLd } from "./json-ld";

export function StaticPageSeo({ path }: { path: string }) {
  const page = seoPages.find((item) => item.path === path);
  if (!page) return null;
  const type =
    path === "/about"
      ? "AboutPage"
      : path === "/contact"
        ? "ContactPage"
        : [
              "/products",
              "/industries",
              "/blog",
              "/case-studies",
              "/gallery",
              "/certifications",
              "/careers",
            ].includes(path)
          ? "CollectionPage"
          : "WebPage";
  return (
    <JsonLd
      data={
        path === "/"
          ? pageSchema(path, page.title, page.description)
          : detailPageSchema(
              path,
              page.title,
              page.description,
              { name: "Home", path: "/" },
              type,
            )
      }
    />
  );
}
