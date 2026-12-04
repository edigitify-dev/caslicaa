import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { catalogueRequests } from "@/db/schema";
import { getSession } from "@/lib/auth";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

function csvCell(value: unknown) {
  let text = value instanceof Date ? value.toISOString() : String(value ?? "");
  // Keep spreadsheet applications from evaluating downloader-supplied text as a formula.
  if (/^[\s\u0000-\u001f]*[=+@-]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
}

export async function GET() {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  if (!db)
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503, headers },
    );

  try {
    const records = await db
      .select()
      .from(catalogueRequests)
      .orderBy(
        desc(catalogueRequests.createdAt),
        desc(catalogueRequests.tokenHash),
      );
    const columns: [string, (record: (typeof records)[number]) => unknown][] = [
      ["Name", (record) => record.name],
      ["Company", (record) => record.company],
      ["Email", (record) => record.email],
      ["WhatsApp number", (record) => record.phone],
      ["Product", (record) => record.productTitle],
      ["Catalogue", (record) => record.catalogueLabel],
      ["Specifications", (record) => record.catalogueSpecifications],
      ["Requested at", (record) => record.createdAt],
      ["Email verified at", (record) => record.emailVerifiedAt],
      ["Downloaded at", (record) => record.downloadedAt],
      ["WhatsApp consent", (record) => (record.whatsappConsent ? "Yes" : "No")],
      [
        "Customer email delivery",
        (record) => record.customerEmailDeliveryStatus,
      ],
      [
        "Customer email delivered at",
        (record) => record.customerEmailDeliveredAt,
      ],
      ["WhatsApp delivery", (record) => record.whatsappDeliveryStatus],
      ["WhatsApp delivered at", (record) => record.whatsappDeliveredAt],
      ["Sales email delivery", (record) => record.salesEmailDeliveryStatus],
      ["Sales email delivered at", (record) => record.salesEmailDeliveredAt],
    ];
    const csv = [
      columns.map(([label]) => csvCell(label)).join(","),
      ...records.map((record) =>
        columns.map(([, value]) => csvCell(value(record))).join(","),
      ),
    ].join("\r\n");
    const date = new Date().toISOString().slice(0, 10);
    return new Response(`\uFEFF${csv}`, {
      headers: {
        ...headers,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="catalogue-leads-${date}.csv"`,
      },
    });
  } catch (error) {
    console.error(
      "[Admin catalogue export] Failed",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { error: "Could not export downloader details." },
      { status: 503, headers },
    );
  }
}
