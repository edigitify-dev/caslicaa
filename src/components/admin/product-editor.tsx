"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { ImageUploader } from "@/components/admin/image-uploader";
import { ProductCatalogueUpload } from "@/components/admin/product-catalogue-upload";
import { absoluteUrl, getProductSeo } from "@/lib/seo";
import {
  productSlug,
  type ManagedProduct,
  type ProductsRecord,
} from "@/lib/products-shared";

const inputClass =
  "mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
const sections = [
  {
    key: "gallery",
    label: "Product images",
    empty: { url: "", alt: "", caption: "" },
    fields: [
      { key: "url", label: "Image", image: true },
      { key: "alt", label: "Image description" },
      { key: "caption", label: "Caption" },
    ],
  },
  {
    key: "specifications",
    label: "Specifications",
    empty: { label: "", value: "" },
    fields: [
      { key: "label", label: "Specification", required: true },
      { key: "value", label: "Value", required: true },
    ],
  },
  {
    key: "features",
    label: "Features",
    empty: { title: "", description: "" },
    fields: [
      { key: "title", label: "Feature title", required: true },
      { key: "description", label: "Description", required: true },
    ],
  },
  {
    key: "applications",
    label: "Applications",
    empty: { title: "", href: "", image: "" },
    fields: [
      { key: "title", label: "Application title", required: true },
      {
        key: "href",
        label: "Website path (e.g. /applications/product-drying)",
        required: true,
      },
      { key: "image", label: "Application image", image: true },
    ],
  },
] as const;
type SectionKey = (typeof sections)[number]["key"];
const blank: Omit<ManagedProduct, "id"> = {
  slug: "",
  title: "",
  category: "",
  modelSeries: "",
  dewPointRating: "",
  subtitle: "",
  description: "",
  seoTitle: "",
  seoDescription: "",
  overview: "",
  mainImage: "",
  gallery: [],
  specifications: [],
  features: [],
  applications: [],
};

export function ProductEditor({ id }: { id?: string }) {
  const router = useRouter();
  const [record, setRecord] = useState<ProductsRecord | null>(null);
  const [product, setProduct] = useState<ManagedProduct | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploads, setUploads] = useState(0);
  const lock = useRef(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setRecord(null);
      setProduct(null);
      setError("");
      try {
        const response = await fetch("/api/admin/products", {
          cache: "no-store",
        });
        const data: ProductsRecord & { error?: string } = await response.json();
        if (!response.ok)
          throw new Error(data.error || "Could not load products.");
        const item = id
          ? data.items.find((item) => item.id === id)
          : { ...blank, id: crypto.randomUUID() };
        if (!item)
          throw new Error(
            "Product not found. Return to the product list to choose another product.",
          );
        setRecord(data);
        setProduct(item);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Could not load this product.",
        );
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [id]);

  function update(key: keyof ManagedProduct, value: string) {
    setProduct((current) => (current ? { ...current, [key]: value } : current));
  }
  function updateRow(
    section: SectionKey,
    index: number,
    key: string,
    value: string,
  ) {
    setProduct((current) =>
      current
        ? {
            ...current,
            [section]: current[section].map((row, i) =>
              i === index ? { ...row, [key]: value } : row,
            ),
          }
        : current,
    );
  }
  function uploadChanged(active: boolean) {
    setUploads((count) => count + (active ? 1 : -1));
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!product || !record || uploads || lock.current) return;
    if (!product.mainImage.trim()) {
      setError("Add a main product image before saving.");
      return;
    }
    lock.current = true;
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: id ?? product.id,
          create: !id,
          product,
          revision: record.revision,
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Could not save this product.");
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not save this product.",
      );
      setSaving(false);
      lock.current = false;
    }
  }

  const disabled = saving || uploads > 0;
  const seo = product ? getProductSeo(product) : null;
  return (
    <>
      <form
        onSubmit={save}
        aria-label="Product details"
        className="space-y-6 pb-6"
      >
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/products"
              aria-label="Back to products"
              className="rounded-xl border border-zinc-200 p-3 text-zinc-500"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
                {id ? "Edit product" : "Add product"}
              </h1>
              <p className="mt-2 text-sm text-zinc-500">
                Save changes to publish them on your website.
              </p>
            </div>
          </div>
          <button
            type="submit"
            disabled={!product || disabled}
            className="bg-primary hover:bg-primary-hover inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            {disabled ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving ? "Saving…" : uploads ? "Uploading…" : "Save product"}
          </button>
        </div>
        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </p>
        )}
        {loading && (
          <p role="status" className="py-12 text-center text-zinc-500">
            Loading product…
          </p>
        )}
        {product && (
          <>
            <fieldset
              disabled={saving}
              className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <legend className="sr-only">Product details</legend>
              <h2 className="text-lg font-semibold text-zinc-900">
                Product details
              </h2>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block text-sm font-medium text-zinc-700">
                  Title *
                  <input
                    required
                    maxLength={250}
                    value={product.title}
                    onChange={(event) => {
                      const title = event.target.value;
                      setProduct((current) =>
                        current
                          ? {
                              ...current,
                              title,
                              slug:
                                !id &&
                                (!current.slug ||
                                  current.slug === productSlug(current.title))
                                  ? productSlug(title)
                                  : current.slug,
                            }
                          : current,
                      );
                    }}
                    className={inputClass}
                  />
                </label>
                <label className="block text-sm font-medium text-zinc-700">
                  Product URL *
                  <input
                    required
                    maxLength={150}
                    pattern="[a-z0-9]+(-[a-z0-9]+)*"
                    value={product.slug}
                    onChange={(event) => update("slug", event.target.value)}
                    className={inputClass}
                  />
                  <span className="mt-1 block text-xs font-normal text-zinc-500">
                    /products/{product.slug || "your-product"}
                  </span>
                </label>
                <label className="block text-sm font-medium text-zinc-700">
                  Category *
                  <input
                    required
                    maxLength={100}
                    value={product.category}
                    onChange={(event) => update("category", event.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block text-sm font-medium text-zinc-700">
                  Model series
                  <input
                    maxLength={250}
                    value={product.modelSeries}
                    onChange={(event) =>
                      update("modelSeries", event.target.value)
                    }
                    className={inputClass}
                  />
                </label>
                <label className="block text-sm font-medium text-zinc-700">
                  Performance / dew point rating
                  <input
                    maxLength={500}
                    value={product.dewPointRating}
                    onChange={(event) =>
                      update("dewPointRating", event.target.value)
                    }
                    className={inputClass}
                  />
                </label>
                <label className="block text-sm font-medium text-zinc-700">
                  Subtitle
                  <input
                    maxLength={1000}
                    value={product.subtitle}
                    onChange={(event) => update("subtitle", event.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="block text-sm font-medium text-zinc-700">
                Description *
                <textarea
                  required
                  maxLength={5000}
                  rows={3}
                  value={product.description}
                  onChange={(event) =>
                    update("description", event.target.value)
                  }
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-medium text-zinc-700">
                Overview
                <textarea
                  maxLength={20000}
                  rows={6}
                  value={product.overview}
                  onChange={(event) => update("overview", event.target.value)}
                  className={inputClass}
                />
              </label>
              <div className="max-w-2xl">
                <ImageUploader
                  label="Main product image"
                  disabled={saving}
                  value={product.mainImage}
                  onChange={(url) => update("mainImage", url)}
                  onUploadingChange={uploadChanged}
                />
                <p className="mt-2 text-xs leading-5 text-zinc-500">
                  This image is also used on the homepage Engineered Solutions
                  card and product listings.
                </p>
              </div>
            </fieldset>
            <fieldset
              disabled={saving}
              className="space-y-5 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <legend className="sr-only">Google SEO</legend>
              <div>
                <h2 className="text-lg font-semibold text-zinc-900">
                  Google SEO
                </h2>
                <p className="mt-2 text-sm text-zinc-500">
                  Customize this product’s search title and description. Leave a
                  field blank to use the product details automatically.
                </p>
              </div>
              <label className="block text-sm font-medium text-zinc-700">
                SEO title
                <input
                  maxLength={250}
                  value={product.seoTitle ?? ""}
                  placeholder={product.title}
                  aria-describedby="seo-title-help"
                  onChange={(event) => update("seoTitle", event.target.value)}
                  className={inputClass}
                />
                <span
                  id="seo-title-help"
                  className="mt-1 block text-xs font-normal text-zinc-500"
                >
                  {seo?.title.length ?? 0} characters including the Casilica
                  brand. Aim for about 50–60 characters.
                </span>
              </label>
              <label className="block text-sm font-medium text-zinc-700">
                Meta description
                <textarea
                  maxLength={500}
                  rows={3}
                  value={product.seoDescription ?? ""}
                  placeholder={product.description}
                  aria-describedby="seo-description-help"
                  onChange={(event) =>
                    update("seoDescription", event.target.value)
                  }
                  className={inputClass}
                />
                <span
                  id="seo-description-help"
                  className="mt-1 block text-xs font-normal text-zinc-500"
                >
                  {seo?.description.length ?? 0} characters. Aim for about
                  150–160 characters.
                </span>
              </label>
              {seo && (
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                  <h3 className="text-sm font-semibold text-zinc-700">
                    Search preview
                  </h3>
                  <p className="mt-3 text-xs break-all text-zinc-600">
                    {absoluteUrl(seo.path)}
                  </p>
                  <p className="mt-1 text-xl break-words text-blue-800">
                    {seo.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 break-words text-zinc-600">
                    {seo.description || "Add a description to preview it here."}
                  </p>
                  <p className="mt-3 text-xs text-zinc-500">
                    Preview only. Google may display different wording.
                  </p>
                </div>
              )}
            </fieldset>
            {sections.map((section) => (
              <fieldset
                key={section.key}
                disabled={saving}
                className="space-y-5 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <legend className="sr-only">{section.label}</legend>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-zinc-900">
                    {section.label}
                  </h2>
                  <button
                    type="button"
                    disabled={disabled || product[section.key].length >= 50}
                    onClick={() =>
                      setProduct((current) =>
                        current
                          ? {
                              ...current,
                              [section.key]: [
                                ...current[section.key],
                                { ...section.empty },
                              ],
                            }
                          : current,
                      )
                    }
                    className="text-primary inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm font-semibold disabled:opacity-50"
                  >
                    <Plus className="h-4 w-4" /> Add entry
                  </button>
                </div>
                {product[section.key].map((row, index) => (
                  <div
                    key={index}
                    className="space-y-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-500">
                        Entry {index + 1}
                      </span>
                      <button
                        type="button"
                        disabled={disabled}
                        aria-label={`Remove ${section.label.toLowerCase()} entry ${index + 1}`}
                        onClick={() =>
                          setProduct((current) =>
                            current
                              ? {
                                  ...current,
                                  [section.key]: current[section.key].filter(
                                    (_, i) => i !== index,
                                  ),
                                }
                              : current,
                          )
                        }
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {section.fields.map((field) => {
                      const value =
                        (row as Record<string, string>)[field.key] ?? "";
                      return "image" in field ? (
                        <div key={field.key} className="max-w-xl">
                          <ImageUploader
                            label={field.label}
                            disabled={saving}
                            value={value}
                            onChange={(url) =>
                              updateRow(section.key, index, field.key, url)
                            }
                            onUploadingChange={uploadChanged}
                          />
                        </div>
                      ) : (
                        <label
                          key={field.key}
                          className="block text-sm font-medium text-zinc-700"
                        >
                          {field.label}
                          {"required" in field ? " *" : ""}
                          <input
                            required={"required" in field}
                            maxLength={
                              field.key === "href"
                                ? 2048
                                : field.key === "description"
                                  ? 5000
                                  : 1000
                            }
                            value={value}
                            onChange={(event) =>
                              updateRow(
                                section.key,
                                index,
                                field.key,
                                event.target.value,
                              )
                            }
                            className={inputClass}
                          />
                        </label>
                      );
                    })}
                  </div>
                ))}
                {!product[section.key].length && (
                  <p className="text-sm text-zinc-500">
                    No entries yet. This section is optional.
                  </p>
                )}
              </fieldset>
            ))}
          </>
        )}
      </form>
      {product && (
        <div className="pb-12">
          <ProductCatalogueUpload
            key={id ?? "new"}
            productId={id}
            disabled={disabled}
            onUploadingChange={uploadChanged}
          />
        </div>
      )}
    </>
  );
}
