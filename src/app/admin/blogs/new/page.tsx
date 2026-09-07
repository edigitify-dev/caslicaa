"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/admin/form-field";
import { DynamicListField } from "@/components/admin/dynamic-list-field";
import { ImageUploader } from "@/components/admin/image-uploader";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import Link from "next/link";

export default function NewBlog() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    category: "",
    image: "",
    readTime: "5 min read",
    authorName: "Casilica Team",
    tags: [] as string[],
    keyTakeaways: [] as string[],
    contentIntro: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create");
      router.push("/admin/blogs");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  function slugify(text: string) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-8 pb-24">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/blogs" className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-zinc-500 shadow-sm transition-colors hover:border-primary/20 hover:text-primary">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary/70">
              Content editor
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900">
              New Blog Post
            </h1>
            <p className="mt-2 text-sm leading-7 text-zinc-600">
              Draft a polished blog post for the public site.
            </p>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(49,103,91,0.18)] transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Publish Post
        </button>
      </div>

      {error && <div className="rounded-3xl border border-red-200 bg-red-50/90 p-4 text-sm text-red-600 shadow-sm">{error}</div>}

      <div className="space-y-8 rounded-3xl border border-white/70 bg-white/90 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            label="Title"
            required
            value={formData.title}
            onChange={(e) => {
              setFormData({ ...formData, title: e.target.value, slug: slugify(e.target.value) });
            }}
          />
          <FormField
            label="Slug"
            required
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: slugify(e.target.value) })}
          />
          <FormField
            label="Category"
            required
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
          <FormField
            label="Author"
            required
            value={formData.authorName}
            onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
          />
        </div>

        <FormField
          label="Excerpt"
          required
          as="textarea"
          rows={3}
          value={formData.excerpt}
          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
        />

        <ImageUploader
          label="Cover Image"
          value={formData.image}
          onChange={(url) => setFormData({ ...formData, image: url })}
        />

        <DynamicListField
          label="Tags"
          items={formData.tags}
          onChange={(tags) => setFormData({ ...formData, tags })}
        />

        <DynamicListField
          label="Key Takeaways"
          items={formData.keyTakeaways}
          onChange={(keyTakeaways) => setFormData({ ...formData, keyTakeaways })}
        />

        <FormField
          label="Introduction Content"
          as="textarea"
          rows={8}
          value={formData.contentIntro}
          onChange={(e) => setFormData({ ...formData, contentIntro: e.target.value })}
        />
        
        <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/80 p-4 text-xs leading-6 text-zinc-500">
          For richer editing, this area can later be replaced with a Markdown or WYSIWYG
          editor without changing the API contract.
        </div>
      </div>
    </form>
  );
}
