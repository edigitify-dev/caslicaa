import "server-only";
import { seoPages } from "@/config/seo-pages";
import {
  applications,
  getAllSubApplicationSlugs,
  getApplicationBySlug,
} from "@/config/applications";
import { getBlogs, getCaseStudies, getJobs } from "./data-fetchers";
import { getPublicProducts } from "./products";
import { isoDate } from "./seo";

export type PublicSeoEntry = {
  path: string;
  title: string;
  description: string;
  image?: string;
  lastModified?: string;
};

/** Read only the same published collections that are available on public pages. */
export async function getPublicSeoInventory(): Promise<PublicSeoEntry[]> {
  const [products, posts, studies, jobs] = await Promise.all([
    getPublicProducts(),
    getBlogs(),
    getCaseStudies(),
    getJobs(),
  ]);
  const appSlugs = [
    ...new Set([
      ...applications.map((app) => app.slug),
      ...getAllSubApplicationSlugs(),
    ]),
  ];
  const entries: PublicSeoEntry[] = [
    ...seoPages,
    ...products.map((product) => ({
      path: `/products/${product.slug}`,
      title: product.title,
      description: product.description,
      image: product.mainImage,
    })),
    ...appSlugs.flatMap((slug) => {
      const app = getApplicationBySlug(slug);
      return app
        ? [
            {
              path: `/applications/${slug}`,
              title: app.title,
              description: app.summary,
              image: app.heroImage ?? app.image,
            },
          ]
        : [];
    }),
    ...posts.map((post) => ({
      path: `/blog/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      image: post.image,
      lastModified: isoDate(post.updatedAt),
    })),
    ...studies.map((study) => ({
      path: `/case-studies/${study.slug}`,
      title: study.title,
      description: study.summary,
      image: study.image,
      lastModified: isoDate(study.updatedAt),
    })),
    ...jobs.map((job) => ({
      path: `/careers/${job.slug}`,
      title: job.title,
      description: job.summary,
      lastModified: isoDate(job.updatedAt),
    })),
  ];
  return [...new Map(entries.map((entry) => [entry.path, entry])).values()];
}
