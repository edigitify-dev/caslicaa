import {
  pgTable,
  serial,
  text,
  boolean,
  timestamp,
  json,
  varchar,
  integer,
} from "drizzle-orm/pg-core";
import type { GalleryCategory } from "@/config/gallery";
import type { ManagedGalleryItem } from "@/lib/gallery-shared";
import type { ManagedProduct } from "@/lib/products-shared";
import type { ManagedClientLogo } from "@/lib/clients-shared";
import type { Certificate } from "@/lib/certifications-shared";
import type { EnquirySource, EnquiryStatus } from "@/lib/enquiries-shared";

export const enquiries = pgTable("enquiries", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  email: varchar("email", { length: 254 }).notNull(),
  company: varchar("company", { length: 200 }).notNull().default(""),
  phone: varchar("phone", { length: 40 }).notNull().default(""),
  topic: varchar("topic", { length: 150 }).notNull(),
  product: varchar("product", { length: 250 }).notNull().default(""),
  message: text("message").notNull(),
  source: varchar("source", { length: 20 }).$type<EnquirySource>().notNull(),
  pagePath: varchar("page_path", { length: 500 }).notNull(),
  status: varchar("status", { length: 20 })
    .$type<EnquiryStatus>()
    .notNull()
    .default("new"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const enquiryRateLimits = pgTable("enquiry_rate_limits", {
  key: varchar("key", { length: 64 }).primaryKey(),
  count: integer("count").notNull(),
  resetsAt: timestamp("resets_at", { withTimezone: true }).notNull(),
});

export const careerApplications = pgTable("career_applications", {
  id: varchar("id", { length: 36 }).primaryKey(),
  jobSlug: varchar("job_slug", { length: 255 }).notNull(),
  jobTitle: varchar("job_title", { length: 200 }).notNull(),
  name: varchar("name", { length: 150 }).notNull(),
  email: varchar("email", { length: 254 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  message: text("message").notNull().default(""),
  resumeFilename: varchar("resume_filename", { length: 150 }).notNull(),
  resumeContentType: varchar("resume_content_type", { length: 100 }).notNull(),
  resumeSize: integer("resume_size").notNull(),
  hrEmailStatus: varchar("hr_email_status", { length: 20 })
    .notNull()
    .default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Keep file contents out of inbox queries. CVs are served only by an authenticated route.
export const careerApplicationResumes = pgTable("career_application_resumes", {
  applicationId: varchar("application_id", { length: 36 })
    .primaryKey()
    .references(() => careerApplications.id, { onDelete: "cascade" }),
  contentBase64: text("content_base64").notNull(),
});

export const catalogueFiles = pgTable("catalogue_files", {
  id: varchar("id", { length: 100 }).primaryKey(),
  productId: varchar("product_id", { length: 100 }).notNull(),
  label: varchar("label", { length: 150 }).notNull(),
  specifications: varchar("specifications", { length: 300 }).notNull(),
  objectKey: text("object_key").notNull(),
  filename: varchar("filename", { length: 150 }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const catalogueRequests = pgTable("catalogue_requests", {
  tokenHash: varchar("token_hash", { length: 64 }).primaryKey(),
  catalogueId: varchar("catalogue_id", { length: 100 }),
  catalogueLabel: varchar("catalogue_label", { length: 150 })
    .notNull()
    .default("Standard catalogue"),
  catalogueSpecifications: varchar("catalogue_specifications", { length: 300 })
    .notNull()
    .default(""),
  productId: varchar("product_id", { length: 100 }).notNull(),
  productTitle: text("product_title").notNull(),
  name: varchar("name", { length: 150 }).notNull(),
  company: varchar("company", { length: 200 }).notNull(),
  email: varchar("email", { length: 254 }).notNull(),
  phone: varchar("phone", { length: 16 }).notNull(),
  whatsappConsent: boolean("whatsapp_consent").default(false).notNull(),
  emailCodeHash: varchar("email_code_hash", { length: 64 }),
  emailVerifiedAt: timestamp("email_verified_at", { withTimezone: true }),
  emailSentAt: timestamp("email_sent_at", { withTimezone: true }),
  emailAttempts: integer("email_attempts").default(0).notNull(),
  emailSendCount: integer("email_send_count").default(0).notNull(),
  emailSendPending: boolean("email_send_pending").default(false).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  downloadedAt: timestamp("downloaded_at", { withTimezone: true }),
  customerEmailDeliveryStatus: varchar("customer_email_delivery_status", {
    length: 20,
  })
    .default("pending")
    .notNull(),
  customerEmailDeliveredAt: timestamp("customer_email_delivered_at", {
    withTimezone: true,
  }),
  whatsappDeliveryStatus: varchar("whatsapp_delivery_status", { length: 20 })
    .default("not_consented")
    .notNull(),
  whatsappDeliveredAt: timestamp("whatsapp_delivered_at", {
    withTimezone: true,
  }),
  salesEmailDeliveryStatus: varchar("sales_email_delivery_status", {
    length: 20,
  })
    .default("pending")
    .notNull(),
  salesEmailDeliveredAt: timestamp("sales_email_delivered_at", {
    withTimezone: true,
  }),
  consentAt: timestamp("consent_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const catalogueRateLimits = pgTable("catalogue_rate_limits", {
  key: varchar("key", { length: 100 }).primaryKey(),
  count: integer("count").notNull(),
  resetsAt: timestamp("resets_at", { withTimezone: true }).notNull(),
});

export const productCatalogs = pgTable("product_catalogs", {
  id: varchar("id", { length: 100 }).primaryKey(),
  items: json("items").$type<ManagedProduct[]>().notNull(),
  revision: integer("revision").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const galleryCollections = pgTable("gallery_collections", {
  id: varchar("id", { length: 100 }).primaryKey(),
  items: json("items").$type<ManagedGalleryItem[]>().notNull(),
  categories: json("categories")
    .$type<GalleryCategory[]>()
    .notNull()
    .default([]),
  revision: integer("revision").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const certificationCollections = pgTable("certification_collections", {
  id: varchar("id", { length: 100 }).primaryKey(),
  items: json("items").$type<Certificate[]>().notNull(),
  revision: integer("revision").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const clientLogoCollections = pgTable("client_logo_collections", {
  id: varchar("id", { length: 100 }).primaryKey(),
  items: json("items").$type<ManagedClientLogo[]>().notNull(),
  revision: integer("revision").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Blogs ────────────────────────────────────────────────────────────────────

export const blogs = pgTable("blogs", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  readTime: varchar("read_time", { length: 50 })
    .notNull()
    .default("5 min read"),
  publishedAt: varchar("published_at", { length: 50 }).notNull(),
  featured: boolean("featured").default(false),
  authorName: varchar("author_name", { length: 255 }).notNull(),
  authorRole: varchar("author_role", { length: 255 }).notNull(),
  authorAvatar: text("author_avatar"),
  image: text("image").notNull(),
  tags: json("tags").$type<string[]>().notNull().default([]),
  keyTakeaways: json("key_takeaways").$type<string[]>().notNull().default([]),
  tableOfContents: json("table_of_contents")
    .$type<{ id: string; title: string }[]>()
    .notNull()
    .default([]),
  contentIntro: text("content_intro").notNull().default(""),
  contentSections: json("content_sections")
    .$type<
      {
        id: string;
        title: string;
        content: string;
        callout?: string;
        bulletPoints?: string[];
      }[]
    >()
    .notNull()
    .default([]),
  contentConclusion: text("content_conclusion").notNull().default(""),
  revision: integer("revision").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Blog = typeof blogs.$inferSelect;
export type NewBlog = typeof blogs.$inferInsert;

// ─── Jobs ─────────────────────────────────────────────────────────────────────

export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  department: varchar("department", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  type: varchar("type", { length: 100 }).notNull().default("Full-time"),
  summary: text("summary").notNull(),
  descriptionPdfUrl: text("description_pdf_url"),
  responsibilities: json("responsibilities")
    .$type<string[]>()
    .notNull()
    .default([]),
  requirements: json("requirements").$type<string[]>().notNull().default([]),
  isActive: boolean("is_active").default(true),
  revision: integer("revision").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Job = typeof jobs.$inferSelect;
export type NewJob = typeof jobs.$inferInsert;

// ─── Case Studies ─────────────────────────────────────────────────────────────

export const caseStudies = pgTable("case_studies", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  client: varchar("client", { length: 255 }).notNull(),
  industry: varchar("industry", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  image: text("image").notNull(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  location: varchar("location", { length: 255 }),
  year: varchar("year", { length: 10 }),
  challenge: text("challenge").notNull(),
  keyIssues: json("key_issues").$type<string[]>().default([]),
  solution: text("solution").notNull(),
  solutionDetails: json("solution_details").$type<string[]>().default([]),
  results: json("results").$type<string[]>().notNull().default([]),
  metrics: json("metrics")
    .$type<{ label: string; value: string }[]>()
    .default([]),
  testimonial: json("testimonial")
    .$type<{ quote: string; author: string; role?: string }>()
    .$default(
      () => null as unknown as { quote: string; author: string; role?: string },
    ),
  cta: text("cta").notNull().default("Request a Site Assessment"),
  revision: integer("revision").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type CaseStudy = typeof caseStudies.$inferSelect;
export type NewCaseStudy = typeof caseStudies.$inferInsert;

// ─── Admin Users ──────────────────────────────────────────────────────────────

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type AdminUser = typeof adminUsers.$inferSelect;
export type NewAdminUser = typeof adminUsers.$inferInsert;

// Drafts and published content are kept separate so saving never changes the live site.
export const websitePages = pgTable("website_pages", {
  id: varchar("id", { length: 255 }).primaryKey(),
  draft: json("draft").$type<Record<string, string>>().notNull().default({}),
  published: json("published")
    .$type<Record<string, string>>()
    .notNull()
    .default({}),
  revision: integer("revision").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  publishedAt: timestamp("published_at"),
});
