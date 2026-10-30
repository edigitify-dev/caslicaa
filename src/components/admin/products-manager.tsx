"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import type { ManagedProduct, ProductsRecord } from "@/lib/products-shared";

export function ProductsManager() {
  const [record, setRecord] = useState<ProductsRecord | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState("");
  const lock = useRef(false);

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("/api/admin/products", {
          cache: "no-store",
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.error || "Could not load products.");
        setRecord(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Could not load products.",
        );
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, []);

  async function remove(product: ManagedProduct) {
    if (
      !record ||
      lock.current ||
      !window.confirm(
        `Delete "${product.title}"? It will be removed from the website.`,
      )
    )
      return;
    lock.current = true;
    setDeleting(product.id);
    setError("");
    try {
      const response = await fetch("/api/admin/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          revision: record.revision,
          items: record.items.filter((item) => item.id !== product.id),
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Could not delete this product.");
      setRecord(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not delete this product.",
      );
    } finally {
      lock.current = false;
      setDeleting("");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Products
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Manage your product catalog, images, and specifications.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-primary hover:bg-primary-hover inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add product
        </Link>
      </div>
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      {loading ? (
        <p role="status" className="py-12 text-center text-zinc-500">
          Loading products…
        </p>
      ) : (
        record && (
          <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Products ({record.items.length})
              </caption>
              <thead className="bg-zinc-50 text-zinc-500">
                <tr>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Model series</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {record.items.map((product) => (
                  <tr key={product.id}>
                    <td className="px-5 py-4">
                      <div className="flex min-w-56 items-center gap-3">
                        <Image
                          src={product.mainImage}
                          alt=""
                          width={64}
                          height={64}
                          unoptimized
                          className="h-16 w-16 rounded-lg bg-zinc-50 object-contain"
                        />
                        <div>
                          <p className="font-semibold text-zinc-900">
                            {product.title}
                          </p>
                          <p className="mt-1 text-xs text-zinc-500">
                            /products/{product.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-zinc-600">
                      {product.category}
                    </td>
                    <td className="px-5 py-4 text-zinc-600">
                      {product.modelSeries || "—"}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/products/${product.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Preview ${product.title}`}
                          className="rounded-lg border border-zinc-200 p-2 text-zinc-600 hover:bg-zinc-50"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/admin/products/${product.id}`}
                          aria-label={`Edit ${product.title}`}
                          className="text-primary rounded-lg border border-zinc-200 p-2 hover:bg-zinc-50"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          disabled={!!deleting}
                          onClick={() => void remove(product)}
                          aria-label={`Delete ${product.title}`}
                          className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                        >
                          {deleting === product.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!record.items.length && (
              <p className="p-12 text-center text-zinc-500">
                No products yet. Add your first product to get started.
              </p>
            )}
          </div>
        )
      )}
    </div>
  );
}
