"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/admin/data-table";
import Image from "next/image";
import { resolveAssetUrl } from "@/lib/asset-urls";

export default function CaseStudiesAdmin() {
  const [caseStudies, setCaseStudies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCaseStudies();
  }, []);

  async function fetchCaseStudies() {
    try {
      const res = await fetch("/api/admin/case-studies");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setCaseStudies(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(cs: any) {
    if (!confirm(`Delete case study "${cs.title}"?`)) return;
    try {
      const res = await fetch(`/api/admin/case-studies/${cs.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setCaseStudies(caseStudies.filter((c) => c.id !== cs.id));
    } catch (err: any) {
      alert(err.message);
    }
  }

  const columns = [
    {
      key: "image",
      header: "Image",
      render: (cs: any) => (
        <div className="relative h-10 w-16 overflow-hidden rounded bg-zinc-100">
          {cs.image && (
            <Image
              src={resolveAssetUrl(cs.image)}
              alt={cs.title}
              fill
              unoptimized
              sizes="64px"
              className="object-cover"
            />
          )}
        </div>
      ),
    },
    { key: "title", header: "Title", render: (cs: any) => <span className="font-medium text-zinc-900">{cs.title}</span> },
    { key: "client", header: "Client" },
    { key: "category", header: "Category" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/70">
            Proof of work
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">Case Studies</h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-600">
            Manage your success stories and keep the portfolio current.
          </p>
        </div>
        <Link
          href="/admin/case-studies/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(49,103,91,0.18)] transition-colors hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" />
          New Case Study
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
          data={caseStudies}
          columns={columns}
          onDelete={handleDelete}
          editPathPrefix="/admin/case-studies"
        />
      )}
    </div>
  );
}
