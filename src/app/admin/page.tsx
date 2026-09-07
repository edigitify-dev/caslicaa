import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { blogs, jobs, caseStudies } from "@/db/schema";
import { sql } from "drizzle-orm";
import Link from "next/link";
import { ArrowRight, BookOpen, Briefcase, FileText, Plus, Activity, Database } from "lucide-react";

export default async function AdminDashboard() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  let stats = { blogs: 0, jobs: 0, caseStudies: 0 };

  if (db) {
    try {
      const [[b], [j], [c]] = await Promise.all([
        db.select({ count: sql<number>`count(*)` }).from(blogs),
        db.select({ count: sql<number>`count(*)` }).from(jobs),
        db.select({ count: sql<number>`count(*)` }).from(caseStudies),
      ]);
      stats = { blogs: Number(b.count), jobs: Number(j.count), caseStudies: Number(c.count) };
    } catch (err) {
      console.error("Dashboard stats error", err);
    }
  }

  const cards = [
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
      <section className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 shadow-xl sm:px-12 sm:py-16">
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-white">
            <span className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80">
              <Activity className="h-4 w-4" />
              Workspace Overview
            </span>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Welcome back, {session.name}
            </h1>
            <p className="mt-4 text-base font-medium text-white/80 sm:text-lg">
              Manage your content pipeline across blogs, careers, and case studies.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider ${db ? 'bg-white text-primary' : 'bg-white/20 text-white'}`}>
              <Database className="h-4 w-4" />
              {db ? "Live Database Connected" : "Config Mode"}
            </div>
          </div>
        </div>
      </section>

      {/* DB Warning if not configured */}
      {!db && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-800 shadow-sm">
          <div className="flex items-center gap-3 font-semibold">
            <Database className="h-5 w-5" />
            <p>Database not configured</p>
          </div>
          <p className="mt-1 text-sm text-amber-700">
            Set your `DATABASE_URL` in the environment variables to activate dynamic data fetching and creation.
          </p>
        </div>
      )}

      {/* Quick Actions */}
      <section>
        <h2 className="mb-5 text-lg font-bold tracking-tight text-zinc-900">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/admin/blogs/new"
            className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-zinc-900 group-hover:text-primary transition-colors">Create Blog</p>
              <p className="text-xs font-medium text-zinc-500">Draft a new article</p>
            </div>
          </Link>

          <Link
            href="/admin/jobs/new"
            className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-zinc-900 group-hover:text-primary transition-colors">Post Job</p>
              <p className="text-xs font-medium text-zinc-500">Open a new position</p>
            </div>
          </Link>

          <Link
            href="/admin/case-studies/new"
            className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition-all hover:border-primary/40 hover:shadow-md hover:shadow-primary/5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-zinc-900 group-hover:text-primary transition-colors">Add Case Study</p>
              <p className="text-xs font-medium text-zinc-500">Document a project</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Metrics Cards */}
      <section>
        <h2 className="mb-5 text-lg font-bold tracking-tight text-zinc-900">Content Metrics</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div key={card.title} className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-md transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
              {/* Decorative Subtle Background */}
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 blur-xl transition-all group-hover:bg-primary/10 group-hover:scale-150" />
              
              <div className="relative z-10 flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-105 group-hover:rotate-3">
                  <card.icon className="h-6 w-6" />
                </div>
                <Link 
                  href={`${card.href}/new`} 
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary"
                >
                  <Plus className="h-5 w-5" />
                </Link>
              </div>

              <div className="relative z-10 mt-8">
                <p className="text-4xl font-bold tracking-tight text-primary">{card.count}</p>
                <p className="mt-1 text-sm font-semibold text-zinc-500">Total {card.title}</p>
              </div>

              <div className="relative z-10 mt-6 border-t border-zinc-100 pt-5">
                <Link 
                  href={card.href} 
                  className="inline-flex w-full items-center justify-between font-bold text-zinc-600 transition-colors group-hover:text-primary"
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
