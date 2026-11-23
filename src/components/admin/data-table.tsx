import React from "react";
import Link from "next/link";
import { Edit, Trash2 } from "lucide-react";

interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onDelete: (item: T) => void;
  editPathPrefix: string;
  idKey?: keyof T;
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  onDelete,
  editPathPrefix,
  idKey = "id",
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="rounded-3xl border border-white/70 bg-white/80 py-14 text-center text-sm text-zinc-500 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
        No records found.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-zinc-600">
          <thead className="bg-zinc-50/90 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-6 py-4">
                  {col.header}
                </th>
              ))}
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 bg-white">
            {data.map((item, i) => (
              <tr key={i} className="transition-colors hover:bg-zinc-50/80">
                {columns.map((col) => (
                  <td key={col.key} className="whitespace-nowrap px-6 py-4">
                    {col.render
                      ? col.render(item)
                      : (item[col.key] as React.ReactNode)}
                  </td>
                ))}
                <td className="px-6 py-4 text-right font-medium">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`${editPathPrefix}/${item[idKey]}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-primary transition-colors hover:border-primary/20 hover:bg-primary/10"
                    >
                      <Edit className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => onDelete(item)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-red-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
