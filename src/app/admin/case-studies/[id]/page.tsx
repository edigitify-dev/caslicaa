"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { FormField } from "@/components/admin/form-field";
import { DynamicListField } from "@/components/admin/dynamic-list-field";
import { ImageUploader } from "@/components/admin/image-uploader";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";

export default function EditCaseStudy() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(1);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    client: "",
    industry: "",
    category: "",
    image: "",
    summary: "",
    location: "",
    year: "",
    challenge: "",
    solution: "",
    keyIssues: [] as string[],
    solutionDetails: [] as string[],
    results: [] as string[],
  });

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch(`/api/admin/case-studies/${params.id}`);
        if (!res.ok) throw new Error("Failed to load");
        const data = await res.json();
        setRevision(data.revision);
        setFormData({
          title: data.title || "",
          slug: data.slug || "",
          client: data.client || "",
          industry: data.industry || "",
          category: data.category || "",
          image: data.image || "",
          summary: data.summary || "",
          location: data.location || "",
          year: data.year || "",
          challenge: data.challenge || "",
          solution: data.solution || "",
          keyIssues: data.keyIssues || [],
          solutionDetails: data.solutionDetails || [],
          results: data.results || [],
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load case study");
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
      const res = await fetch(`/api/admin/case-studies/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, revision }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update");
      router.push("/admin/case-studies");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update case study");
      setLoading(false);
    }
  }

  if (fetching) return <div className="p-12 text-center text-sm text-zinc-500">Loading...</div>;

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-8 pb-24">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/case-studies" className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-500 shadow-sm transition-colors hover:border-primary/20 hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/70">
              Proof editor
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900">
              Edit Case Study
            </h1>
            <p className="mt-2 text-sm leading-7 text-zinc-600">
              Refine the project story and impact details.
            </p>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(49,103,91,0.18)] transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Changes
        </button>
      </div>

      {error && <div className="rounded-3xl border border-red-200 bg-red-50/90 p-4 text-sm text-red-600 shadow-sm">{error}</div>}

      <div className="space-y-8 rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
        <ImageUploader label="Cover Image" value={formData.image} onChange={(url) => setFormData({ ...formData, image: url })} />

        <div className="grid gap-6 md:grid-cols-2">
          <FormField label="Title" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
          <FormField label="Slug" required value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} />
          <FormField label="Client Name" required value={formData.client} onChange={(e) => setFormData({ ...formData, client: e.target.value })} />
          <FormField label="Category" required value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
          <FormField label="Industry" value={formData.industry} onChange={(e) => setFormData({ ...formData, industry: e.target.value })} />
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
            <FormField label="Year" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} />
          </div>
        </div>

        <FormField label="Summary" required as="textarea" rows={3} value={formData.summary} onChange={(e) => setFormData({ ...formData, summary: e.target.value })} />
        <FormField label="The Challenge" required as="textarea" rows={4} value={formData.challenge} onChange={(e) => setFormData({ ...formData, challenge: e.target.value })} />
        <DynamicListField label="Key Issues" items={formData.keyIssues} onChange={(items) => setFormData({ ...formData, keyIssues: items })} />
        <FormField label="The Solution" required as="textarea" rows={4} value={formData.solution} onChange={(e) => setFormData({ ...formData, solution: e.target.value })} />
        <DynamicListField label="Solution Details" items={formData.solutionDetails} onChange={(items) => setFormData({ ...formData, solutionDetails: items })} />
        <DynamicListField label="Results & Impact" items={formData.results} onChange={(items) => setFormData({ ...formData, results: items })} />
      </div>
    </form>
  );
}
