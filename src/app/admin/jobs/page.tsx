"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/admin/data-table";

export default function JobsAdmin() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    try {
      const res = await fetch("/api/admin/jobs");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setJobs(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(job: any) {
    if (!confirm(`Delete job "${job.title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/jobs/${job.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setJobs(jobs.filter((j) => j.id !== job.id));
    } catch (err: any) {
      alert(err.message);
    }
  }

  const columns = [
    { key: "title", header: "Title", render: (j: any) => <span className="font-medium text-zinc-900">{j.title}</span> },
    { key: "department", header: "Department" },
    { key: "location", header: "Location" },
    { key: "type", header: "Type" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/70">
            Hiring hub
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">Job Openings</h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-600">
            Manage careers and job postings from one clean workspace.
          </p>
        </div>
        <Link
          href="/admin/jobs/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(49,103,91,0.18)] transition-colors hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" />
          New Job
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
          data={jobs}
          columns={columns}
          onDelete={handleDelete}
          editPathPrefix="/admin/jobs"
        />
      )}
    </div>
  );
}
