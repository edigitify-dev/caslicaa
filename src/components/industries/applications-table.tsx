import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { applications } from "@/config/applications";

export function ApplicationsTable() {
  return (
    <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm">
      <div className="scrollbar-hide overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-black/5 bg-zinc-50/80">
              <th className="whitespace-nowrap px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-zinc-500 md:px-7">
                Application
              </th>
              <th className="whitespace-nowrap px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-zinc-500 md:px-7">
                Category
              </th>
              <th className="hidden px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-zinc-500 sm:table-cell md:px-7">
                Summary
              </th>
              <th className="px-5 py-4 md:px-7" />
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => {
              const Icon = app.icon;

              return (
                <tr
                  key={app.slug}
                  className="group border-b border-black/5 transition-colors last:border-0 hover:bg-primary/[0.03]"
                >
                  <td className="px-5 py-4 md:px-7">
                    <Link href={`/applications/${app.slug}`} className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                      </span>
                      <span className="text-sm font-bold tracking-tight text-zinc-900 group-hover:text-primary md:text-base">
                        {app.title}
                      </span>
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold text-zinc-500 md:px-7 md:text-sm">
                    {app.category}
                  </td>
                  <td className="hidden max-w-md px-5 py-4 text-sm leading-relaxed text-zinc-500 sm:table-cell md:px-7">
                    {app.summary}
                  </td>
                  <td className="px-5 py-4 text-right md:px-7">
                    <Link
                      href={`/applications/${app.slug}`}
                      aria-label={`View ${app.title} details`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-zinc-300 transition-all group-hover:bg-primary group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
