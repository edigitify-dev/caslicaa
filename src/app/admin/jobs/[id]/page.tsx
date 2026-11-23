"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { FormField } from "@/components/admin/form-field";
import { DynamicListField } from "@/components/admin/dynamic-list-field";
import { PdfUploader } from "@/components/admin/pdf-uploader";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";

export default function EditJob() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(1);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    department: "",
    location: "",
    type: "Full-time",
    summary: "",
    descriptionPdfUrl: "",
    responsibilities: [] as string[],
    requirements: [] as string[],
  });

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch(`/api/admin/jobs/${params.id}`);
        if (!res.ok) throw new Error("Failed to load");
        const data = await res.json();
        setRevision(data.revision);
        setFormData({
          title: data.title || "",
          slug: data.slug || "",
          department: data.department || "",
          location: data.location || "",
          type: data.type || "Full-time",
          summary: data.summary || "",
          descriptionPdfUrl: data.descriptionPdfUrl || "",
          responsibilities: data.responsibilities || [],
          requirements: data.requirements || [],
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load job");
      } finally {
        setFetching(false);
      }
    }
    loadData();
  }, [params.id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/admin/jobs/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, revision }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update");
      router.push("/admin/jobs");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update job");
      setLoading(false);
    }
  }

  if (fetching) return <div className="p-12 text-center text-sm text-zinc-500">Loading...</div>;

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-8 pb-24">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/jobs" className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-500 shadow-sm transition-colors hover:border-primary/20 hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/70">
              Hiring editor
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900">
              Edit Job
            </h1>
            <p className="mt-2 text-sm leading-7 text-zinc-600">
              Keep the role details accurate and easy to scan.
            </p>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading || uploadingPdf}
          className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(49,103,91,0.18)] transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading || uploadingPdf ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {uploadingPdf ? "Uploading PDF…" : "Save Changes"}
        </button>
      </div>

      {error && <div className="rounded-3xl border border-red-200 bg-red-50/90 p-4 text-sm text-red-600 shadow-sm">{error}</div>}

      <div className="space-y-8 rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
        <div className="grid gap-6 md:grid-cols-2">
          <FormField label="Title" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
          <FormField label="Slug" required value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} />
          <FormField label="Department" required value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} />
          <FormField label="Location" required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
          <FormField label="Employment Type" required value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} />
        </div>

        <FormField label="Summary" required as="textarea" rows={4} value={formData.summary} onChange={(e) => setFormData({ ...formData, summary: e.target.value })} />

        <PdfUploader
          value={formData.descriptionPdfUrl}
          onChange={(descriptionPdfUrl) =>
            setFormData({ ...formData, descriptionPdfUrl })
          }
          onUploadingChange={setUploadingPdf}
          disabled={loading}
        />

        <DynamicListField label="Responsibilities" items={formData.responsibilities} onChange={(items) => setFormData({ ...formData, responsibilities: items })} />
        <DynamicListField label="Requirements" items={formData.requirements} onChange={(items) => setFormData({ ...formData, requirements: items })} />
      </div>
    </form>
  );
}
