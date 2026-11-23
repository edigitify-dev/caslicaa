"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/admin/data-table";

type BlogRow = {
  [key: string]: unknown;
  id: number;
  revision: number;
  title: string;
  category: string;
  publishedAt: string;
};

export default function BlogsAdmin() {
  const [blogs, setBlogs] = useState<BlogRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("/api/admin/blogs");
        if (!res.ok) throw new Error("Failed to fetch");
        setBlogs((await res.json()) as BlogRow[]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch blogs");
      } finally {
        setLoading(false);
      }
    }
    void fetchBlogs();
  }, []);

  async function handleDelete(blog: BlogRow) {
    if (!confirm(`Delete blog "${blog.title}"?`)) return;
    try {
      const res = await fetch(
        `/api/admin/blogs/${blog.id}?revision=${blog.revision}`,
        { method: "DELETE" },
      );
      const result = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(result.error || "Delete failed");
      setBlogs((current) => current.filter((b) => b.id !== blog.id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed");
    }
  }

  const columns = [
    { key: "title", header: "Title", render: (b: BlogRow) => <span className="font-medium text-zinc-900">{b.title}</span> },
    { key: "category", header: "Category" },
    { key: "publishedAt", header: "Published" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/70">
            Content library
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">Blogs</h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-600">
            Manage your blog posts and keep the editorial feed up to date.
          </p>
        </div>
        <Link
          href="/admin/blogs/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(49,103,91,0.18)] transition-colors hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" />
          New Blog
        </Link>
      </div>

      {error ? (
        <div className="rounded-3xl border border-red-200 bg-red-50/90 p-4 text-sm text-red-600 shadow-sm">
          {error}
        </div>
      ) : loading ? (
        <div className="rounded-3xl border border-white/70 bg-white/80 py-12 text-center text-sm text-zinc-500 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
          Loading...
        </div>
      ) : (
        <DataTable
          data={blogs}
          columns={columns}
          onDelete={handleDelete}
          editPathPrefix="/admin/blogs"
        />
      )}
    </div>
  );
}
