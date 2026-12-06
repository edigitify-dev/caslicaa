import type { ProductDetail } from "@/config/products";
import type { BlogPost } from "@/config/blogs";
import {
  absoluteUrl,
  breadcrumbSchema,
  isoDate,
  organizationId,
  pageSchema,
  plainText,
  seoImage,
} from "./seo";

export function productSchema(product: ProductDetail) {
  const path = `/products/${product.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${absoluteUrl(path)}#product`,
        url: absoluteUrl(path),
        name: product.title,
        description: plainText(product.description),
        category: product.category,
        model: product.modelSeries,
        image: [
          ...new Set([
            product.mainImage,
            ...product.gallery.map((item) => item.url),
          ]),
        ]
          .filter(Boolean)
          .map(seoImage),
        brand: { "@type": "Brand", name: "Casilica" },
        manufacturer: { "@id": organizationId },
        additionalProperty: product.specifications.map((spec) => ({
          "@type": "PropertyValue",
          name: spec.label,
          value: spec.value,
        })),
      },
      {
        ...pageSchema(path, product.title, product.description),
        mainEntity: { "@id": `${absoluteUrl(path)}#product` },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: product.title, path },
      ]),
    ] as const,
  };
}

export function blogSchema(post: BlogPost) {
  const path = `/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${absoluteUrl(path)}#article`,
        headline: post.title,
        description: plainText(post.excerpt),
        url: absoluteUrl(path),
        image: seoImage(post.image),
        datePublished: isoDate(post.publishedAt),
        dateModified: isoDate(post.updatedAt),
        inLanguage: "en",
        author: {
          "@type": "Person",
          name: post.author.name,
          jobTitle: post.author.role,
        },
        publisher: { "@id": organizationId },
        mainEntityOfPage: { "@id": `${absoluteUrl(path)}#webpage` },
        keywords: post.tags,
        articleSection: post.category,
        articleBody: plainText(
          [
            post.content.intro,
            ...post.content.sections.map((section) =>
              [
                section.title,
                section.content,
                ...(section.bulletPoints ?? []),
              ].join(" "),
            ),
            post.content.conclusion,
          ].join(" "),
        ),
      },
      pageSchema(path, post.title, post.excerpt),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog & Insights", path: "/blog" },
        { name: post.title, path },
      ]),
    ] as const,
  };
}

export function detailPageSchema(
  path: string,
  title: string,
  description: string,
  parent: { name: string; path: string },
  type = "WebPage",
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      pageSchema(path, title, description, type),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        ...(parent.path === "/" ? [] : [parent]),
        { name: title, path },
      ]),
    ] as const,
  };
}
