import * as dotenv from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { blogs, jobs, caseStudies } from "./src/db/schema";
import { blogPosts } from "./src/config/blogs";
import { jobOpenings } from "./src/config/jobs";
import { caseStudies as staticCaseStudies } from "./src/config/case-studies";

dotenv.config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

async function seed() {
  console.log("Seeding database...");

  // Seed Blogs
  console.log(`Seeding ${blogPosts.length} blogs...`);
  for (const post of blogPosts) {
    try {
      await db.insert(blogs).values({
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        category: post.category,
        readTime: post.readTime,
        publishedAt: post.publishedAt,
        authorName: post.author.name,
        authorRole: post.author.role,
        authorAvatar: post.author.avatar || null,
        image: post.image,
        tags: post.tags,
        featured: post.featured || false,
        keyTakeaways: post.keyTakeaways,
        tableOfContents: post.tableOfContents,
        contentIntro: post.content.intro,
        contentSections: post.content.sections,
        contentConclusion: post.content.conclusion,
      });
      console.log(`✅ Blog inserted: ${post.title}`);
    } catch (e: any) {
      console.error(`❌ Failed to insert blog ${post.slug}:`, e.message);
    }
  }

  // Seed Jobs
  console.log(`\nSeeding ${jobOpenings.length} jobs...`);
  for (const job of jobOpenings) {
    try {
      await db.insert(jobs).values({
        slug: job.slug,
        title: job.title,
        department: job.department,
        location: job.location,
        type: job.type,
        summary: job.summary,
        responsibilities: job.responsibilities,
        requirements: job.requirements,
      });
      console.log(`✅ Job inserted: ${job.title}`);
    } catch (e: any) {
      console.error(`❌ Failed to insert job ${job.slug}:`, e.message);
    }
  }

  // Seed Case Studies
  console.log(`\nSeeding ${staticCaseStudies.length} case studies...`);
  for (const study of staticCaseStudies) {
    try {
      await db.insert(caseStudies).values({
        slug: study.slug,
        client: study.client,
        industry: study.industry,
        category: study.category,
        image: study.image,
        title: study.title,
        summary: study.summary,
        location: study.location || null,
        year: study.year || null,
        challenge: study.challenge,
        keyIssues: study.keyIssues || [],
        solution: study.solution,
        solutionDetails: study.solutionDetails || [],
        results: study.results,
        metrics: study.metrics || [],
        testimonial: study.testimonial || null,
        cta: study.cta,
      });
      console.log(`✅ Case study inserted: ${study.title}`);
    } catch (e: any) {
      console.error(`❌ Failed to insert case study ${study.slug}:`, e.message);
    }
  }

  console.log("\nSeeding complete!");
}

seed().catch((err) => {
  console.error("Seeding error:", err);
  process.exit(1);
});
