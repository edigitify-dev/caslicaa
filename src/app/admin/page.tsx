import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getPublicProducts } from "@/lib/products";
import { db } from "@/db";
import { blogs, jobs, caseStudies } from "@/db/schema";
import { sql } from "drizzle-orm";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  FileText,
  Plus,
  Activity,
  Database,
  PanelsTopLeft,
  Package,
} from "lucide-react";

export default async function AdminDashboard() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const productCount = (await getPublicProducts()).length;

  let stats = { blogs: 0, jobs: 0, caseStudies: 0 };

  if (db) {
    try {
      const [[b], [j], [c]] = await Promise.all([
        db.select({ count: sql<number>`count(*)` }).from(blogs),
        db.select({ count: sql<number>`count(*)` }).from(jobs),
        db.select({ count: sql<number>`count(*)` }).from(caseStudies),
      ]);
      stats = {
        blogs: Number(b.count),
        jobs: Number(j.count),
        caseStudies: Number(c.count),
      };
    } catch (err) {
      console.error("Dashboard stats error", err);
    }
  }

  const cards = [
    {
      title: "Products",
      count: productCount,
      icon: Package,
      href: "/admin/products",
    },
    {
      title: "Blogs",
      count: stats.blogs,
      icon: BookOpen,
      href: "/admin/blogs",
    },
    {
      title: "Job Openings",
      count: stats.jobs,
      icon: Briefcase,
      href: "/admin/jobs",
    },
    {
      title: "Case Studies",
      count: stats.caseStudies,
      icon: FileText,
      href: "/admin/case-studies",
    },
  ];

  return (
    <div className="w-full space-y-10">
      {/* Header Section - Clean Green/White Aesthetic */}
      <section className="bg-primary relative overflow-hidden rounded-3xl px-8 py-12 shadow-xl sm:px-12 sm:py-16">
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-white">
            <span className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-white/80 uppercase">
              <Activity className="h-4 w-4" />
              Workspace Overview
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Welcome back, {session.name}
            </h1>
            <p className="mt-4 text-base font-medium text-white/80 sm:text-lg">
              Your website pages, products, stories, careers, and case studies,
              all in one place.
            </p>
          </div>
        </div>
      </section>

      <Link
        href="/admin/pages"
        className="group border-primary/15 hover:border-primary/40 flex flex-col justify-between gap-5 rounded-3xl border bg-white p-7 shadow-sm transition hover:shadow-lg sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-5">
          <span className="bg-primary/10 text-primary flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
            <PanelsTopLeft className="h-6 w-6" />
          </span>
          <div>
            <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase">
              Content studio
            </span>
            <h2 className="mt-1 text-xl font-bold tracking-tight">
              Manage your website pages
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Edit page content, update images, preview drafts, and publish.
            </p>
          </div>
        </div>
        <span className="text-primary flex shrink-0 items-center gap-2 text-sm font-bold">
          Open page library{" "}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </Link>

      {/* DB Warning if not configured */}
      {!db && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-800 shadow-sm">
          <div className="flex items-center gap-3 font-semibold">
            <Database className="h-5 w-5" />
            <p>Database not configured</p>
          </div>
          <p className="mt-1 text-sm text-amber-700">
            Set your `DATABASE_URL` in the environment variables to activate
            dynamic data fetching and creation.
          </p>
        </div>
      )}

      {/* Quick Actions */}
      <section>
        <h2 className="mb-5 text-lg font-bold tracking-tight text-zinc-900">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/admin/blogs/new"
            className="group hover:border-primary/40 hover:shadow-primary/5 flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:shadow-md"
          >
            <div className="bg-primary/10 text-primary group-hover:bg-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-110 group-hover:text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="group-hover:text-primary font-bold text-zinc-900 transition-colors">
                Create Blog
              </p>
              <p className="text-xs font-medium text-zinc-500">
                Draft a new article
              </p>
            </div>
          </Link>

          <Link
            href="/admin/jobs/new"
            className="group hover:border-primary/40 hover:shadow-primary/5 flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:shadow-md"
          >
            <div className="bg-primary/10 text-primary group-hover:bg-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-110 group-hover:text-white">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="group-hover:text-primary font-bold text-zinc-900 transition-colors">
                Post Job
              </p>
              <p className="text-xs font-medium text-zinc-500">
                Open a new position
              </p>
            </div>
          </Link>

          <Link
            href="/admin/case-studies/new"
            className="group hover:border-primary/40 hover:shadow-primary/5 flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:shadow-md"
          >
            <div className="bg-primary/10 text-primary group-hover:bg-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-110 group-hover:text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="group-hover:text-primary font-bold text-zinc-900 transition-colors">
                Add Case Study
              </p>
              <p className="text-xs font-medium text-zinc-500">
                Document a project
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Metrics Cards */}
      <section>
        <h2 className="mb-5 text-lg font-bold tracking-tight text-zinc-900">
          Content Metrics
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group hover:border-primary/40 hover:shadow-primary/10 relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Decorative Subtle Background */}
              <div className="bg-primary/5 group-hover:bg-primary/10 absolute -top-12 -right-12 h-32 w-32 rounded-full blur-xl transition-all group-hover:scale-150" />

              <div className="relative z-10 flex items-start justify-between">
                <div className="bg-primary shadow-primary/20 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg transition-transform group-hover:scale-105 group-hover:rotate-3">
                  <card.icon className="h-6 w-6" />
                </div>
                <Link
                  href={`${card.href}/new`}
                  className="hover:border-primary hover:bg-primary/5 hover:text-primary flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 transition-colors"
                >
                  <Plus className="h-5 w-5" />
                </Link>
              </div>

              <div className="relative z-10 mt-8">
                <p className="text-primary text-4xl font-bold tracking-tight">
                  {card.count}
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-500">
                  Total {card.title}
                </p>
              </div>

              <div className="relative z-10 mt-6 border-t border-zinc-100 pt-5">
                <Link
                  href={card.href}
                  className="group-hover:text-primary inline-flex w-full items-center justify-between font-bold text-zinc-600 transition-colors"
                >
                  Manage all
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
