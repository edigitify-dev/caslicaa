import { cache } from "react";
import { db } from "@/db";
import { blogs, jobs, caseStudies } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

import { blogPosts as staticBlogs, type BlogPost } from "@/config/blogs";
import { jobOpenings as staticJobs, type JobOpening } from "@/config/jobs";
import {
  caseStudies as staticCaseStudies,
  resolveCaseStudyImage,
  type CaseStudy,
} from "@/config/case-studies";
import { Wrench } from "lucide-react"; // Default icon for DB case studies

// ─── Map DB Models to Static Types ────────────────────────────────────────────

function mapBlog(dbBlog: any): BlogPost {
  return {
    ...dbBlog,
    author: {
      name: dbBlog.authorName,
      role: dbBlog.authorRole,
      avatar: dbBlog.authorAvatar,
    },
    content: {
      intro: dbBlog.contentIntro,
      sections: dbBlog.contentSections || [],
      conclusion: dbBlog.contentConclusion,
    },
  };
}

function mapCaseStudy(dbCs: any): CaseStudy {
  return {
    ...dbCs,
    image: resolveCaseStudyImage(dbCs.slug, dbCs.image),
    icon: Wrench, // fallback since DB doesn't store component references
    keyIssues: dbCs.keyIssues || undefined,
    solutionDetails: dbCs.solutionDetails || undefined,
    location: dbCs.location || undefined,
    year: dbCs.year || undefined,
    testimonial: dbCs.testimonial || undefined,
  };
}

// ─── Blogs ────────────────────────────────────────────────────────────────────

export const getBlogs = cache(async function getBlogs(): Promise<BlogPost[]> {
  if (db) {
    try {
      const rows = await db.select().from(blogs).orderBy(desc(blogs.createdAt));
      return rows.map(mapBlog) as BlogPost[];
    } catch (err) {
      console.error("DB Fetch blogs failed, falling back to static:", err);
    }
  }
  return staticBlogs;
});

export const getBlogBySlug = cache(async function getBlogBySlug(
  slug: string,
): Promise<BlogPost | undefined> {
  if (db) {
    try {
      const [blog] = await db
        .select()
        .from(blogs)
        .where(eq(blogs.slug, slug))
        .limit(1);
      return blog ? (mapBlog(blog) as BlogPost) : undefined;
    } catch (err) {
      console.error(
        "DB Fetch blog by slug failed, falling back to static:",
        err,
      );
    }
  }
  return staticBlogs.find((b) => b.slug === slug);
});

// ─── Jobs ─────────────────────────────────────────────────────────────────────

export const getJobs = cache(async function getJobs(): Promise<JobOpening[]> {
  if (db) {
    try {
      const rows = await db
        .select()
        .from(jobs)
        .where(eq(jobs.isActive, true))
        .orderBy(desc(jobs.createdAt));
      return rows as unknown as JobOpening[];
    } catch (err) {
      console.error("DB Fetch jobs failed:", err);
      return [];
    }
  }
  return staticJobs;
});

export const getJobBySlug = cache(async function getJobBySlug(
  slug: string,
): Promise<JobOpening | undefined> {
  if (db) {
    try {
      const [job] = await db
        .select()
        .from(jobs)
        .where(eq(jobs.slug, slug))
        .limit(1);
      return job?.isActive ? (job as unknown as JobOpening) : undefined;
    } catch (err) {
      console.error("DB Fetch job by slug failed:", err);
      return undefined;
    }
  }
  return staticJobs.find((j) => j.slug === slug);
});

// ─── Case Studies ─────────────────────────────────────────────────────────────

export const getCaseStudies = cache(async function getCaseStudies(): Promise<
  CaseStudy[]
> {
  if (db) {
    try {
      const rows = await db
        .select()
        .from(caseStudies)
        .orderBy(desc(caseStudies.createdAt));
      return rows.map(mapCaseStudy) as CaseStudy[];
    } catch (err) {
      console.error(
        "DB Fetch case studies failed, falling back to static:",
        err,
      );
    }
  }
  return staticCaseStudies;
});

export const getCaseStudyBySlug = cache(async function getCaseStudyBySlug(
  slug: string,
): Promise<CaseStudy | undefined> {
  if (db) {
    try {
      const [cs] = await db
        .select()
        .from(caseStudies)
        .where(eq(caseStudies.slug, slug))
        .limit(1);
      return cs ? (mapCaseStudy(cs) as CaseStudy) : undefined;
    } catch (err) {
      console.error(
        "DB Fetch case study by slug failed, falling back to static:",
        err,
      );
    }
  }
  return staticCaseStudies.find((c) => c.slug === slug);
});
