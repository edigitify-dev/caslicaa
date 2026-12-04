import { randomUUID } from "node:crypto";
import { and, desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { catalogueFiles, catalogueRequests } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getProductsRecord } from "@/lib/products";
import { catalogueFilename, CatalogueError } from "@/lib/catalogue-validation";
import { storeCatalogue } from "@/lib/catalogue-storage";
import { isBrevoConfigured } from "@/lib/brevo";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };
function failure(error: unknown) {
  console.error(
    "[Admin catalogues] Request failed",
    error instanceof Error ? error.name : "Unknown error",
  );
  return NextResponse.json(
    {
      error:
        error instanceof CatalogueError
          ? error.message
          : "Catalogue storage is unavailable. Check configuration and run the catalogue migration.",
    },
    { status: error instanceof CatalogueError ? error.status : 503, headers },
  );
}

export async function GET(request: Request) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  try {
    if (!db) throw new CatalogueError("Database is not configured.", 503);
    const productId = new URL(request.url).searchParams.get("productId");
    if (productId !== null) {
      if (!/^[a-zA-Z0-9_-]{1,100}$/.test(productId))
        throw new CatalogueError("Invalid product.");
      const files = await db
        .select({
          id: catalogueFiles.id,
          label: catalogueFiles.label,
          specifications: catalogueFiles.specifications,
          filename: catalogueFiles.filename,
          updatedAt: catalogueFiles.updatedAt,
        })
        .from(catalogueFiles)
        .where(eq(catalogueFiles.productId, productId))
        .orderBy(desc(catalogueFiles.updatedAt));
      return NextResponse.json(
        { catalogues: files, filename: files[0]?.filename ?? null },
        { headers },
      );
    }
    const page = Number(new URL(request.url).searchParams.get("page") || 0);
    if (!Number.isSafeInteger(page) || page < 0 || page > 100000)
      throw new CatalogueError("Invalid page.");
    const [products, files, requests] = await Promise.all([
      getProductsRecord(),
      db
        .select({
          id: catalogueFiles.id,
          productId: catalogueFiles.productId,
          label: catalogueFiles.label,
          specifications: catalogueFiles.specifications,
          filename: catalogueFiles.filename,
          updatedAt: catalogueFiles.updatedAt,
        })
        .from(catalogueFiles)
        .orderBy(desc(catalogueFiles.updatedAt)),
      db
        .select({
          id: catalogueRequests.tokenHash,
          productTitle: catalogueRequests.productTitle,
          name: catalogueRequests.name,
          company: catalogueRequests.company,
          email: catalogueRequests.email,
          emailVerifiedAt: catalogueRequests.emailVerifiedAt,
          phone: catalogueRequests.phone,
          createdAt: catalogueRequests.createdAt,
          downloadedAt: catalogueRequests.downloadedAt,
          catalogueLabel: catalogueRequests.catalogueLabel,
          catalogueSpecifications: catalogueRequests.catalogueSpecifications,
          whatsappConsent: catalogueRequests.whatsappConsent,
          customerEmailDeliveryStatus:
            catalogueRequests.customerEmailDeliveryStatus,
          customerEmailDeliveredAt: catalogueRequests.customerEmailDeliveredAt,
          whatsappDeliveryStatus: catalogueRequests.whatsappDeliveryStatus,
          whatsappDeliveredAt: catalogueRequests.whatsappDeliveredAt,
          salesEmailDeliveryStatus: catalogueRequests.salesEmailDeliveryStatus,
          salesEmailDeliveredAt: catalogueRequests.salesEmailDeliveredAt,
        })
        .from(catalogueRequests)
        .orderBy(
          desc(catalogueRequests.createdAt),
          desc(catalogueRequests.tokenHash),
        )
        .limit(51)
        .offset(page * 50),
    ]);
    return NextResponse.json(
      {
        products: products.items.map(({ id, title }) => {
          const catalogues = files
            .filter((file) => file.productId === id)
            .map((file) => ({
              id: file.id,
              label: file.label,
              specifications: file.specifications,
              filename: file.filename,
              updatedAt: file.updatedAt,
            }));
          return {
            id,
            title,
            catalogues,
            filename: catalogues[0]?.filename ?? null,
          };
        }),
        requests: requests.slice(0, 50),
        hasMore: requests.length > 50,
        emailVerificationConfigured: isBrevoConfigured(),
      },
      { headers },
    );
  } catch (error) {
    return failure(error);
  }
}

export async function POST(request: Request) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  try {
    if (!db) throw new CatalogueError("Database is not configured.", 503);
    if (Number(request.headers.get("content-length")) > 11 * 1024 * 1024)
      throw new CatalogueError("PDF must be 10 MB or smaller.", 413);
    const form = await request.formData();
    const productId = form.get("productId");
    const product = (await getProductsRecord()).items.find(
      (item) => item.id === productId,
    );
    if (!product) throw new CatalogueError("Select an existing product.");
    const catalogueId = form.get("catalogueId");
    const rawLabel = form.get("label");
    const rawSpecifications = form.get("specifications");
    const label = typeof rawLabel === "string" ? rawLabel.trim() : "";
    const specifications =
      typeof rawSpecifications === "string" ? rawSpecifications.trim() : "";
    if (!label || label.length > 150 || /[\x00-\x1f]/.test(label))
      throw new CatalogueError("Enter a catalogue name up to 150 characters.");
    if (specifications.length > 300 || /[\x00-\x1f]/.test(specifications))
      throw new CatalogueError(
        "Specifications must be 300 characters or fewer.",
      );
    if (
      catalogueId !== null &&
      (typeof catalogueId !== "string" ||
        !/^[a-zA-Z0-9_-]{1,100}$/.test(catalogueId))
    )
      throw new CatalogueError("Invalid catalogue.");
    const file = form.get("file");
    if (
      !(file instanceof File) ||
      file.type !== "application/pdf" ||
      file.size < 5 ||
      file.size > 10 * 1024 * 1024
    )
      throw new CatalogueError("Upload a PDF up to 10 MB.");
    const bytes = Buffer.from(await file.arrayBuffer());
    if (bytes.subarray(0, 5).toString("ascii") !== "%PDF-")
      throw new CatalogueError("Invalid PDF file.");
    const id = typeof catalogueId === "string" ? catalogueId : randomUUID();
    if (typeof catalogueId === "string") {
      const [existing] = await db
        .select({ id: catalogueFiles.id })
        .from(catalogueFiles)
        .where(
          and(
            eq(catalogueFiles.id, id),
            eq(catalogueFiles.productId, product.id),
          ),
        )
        .limit(1);
      if (!existing) throw new CatalogueError("Catalogue not found.", 404);
    }
    const objectKey = `catalogues/${product.id}/${id}/${randomUUID()}.pdf.enc`;
    const filename = catalogueFilename(label);
    await storeCatalogue(objectKey, bytes);
    if (catalogueId) {
      const [updated] = await db
        .update(catalogueFiles)
        .set({
          label,
          specifications,
          objectKey,
          filename,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(catalogueFiles.id, id),
            eq(catalogueFiles.productId, product.id),
          ),
        )
        .returning({ id: catalogueFiles.id });
      if (!updated) throw new CatalogueError("Catalogue not found.", 404);
    } else {
      await db.insert(catalogueFiles).values({
        id,
        productId: product.id,
        label,
        specifications,
        objectKey,
        filename,
      });
    }
    return NextResponse.json(
      { id, label, specifications, filename },
      { headers },
    );
  } catch (error) {
    return failure(error);
  }
}

export async function DELETE(request: Request) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  try {
    if (!db) throw new CatalogueError("Database is not configured.", 503);
    const productId = new URL(request.url).searchParams.get("productId");
    const catalogueId = new URL(request.url).searchParams.get("catalogueId");
    if (!productId || productId.length > 100)
      throw new CatalogueError("Invalid product.");
    if (catalogueId !== null && !/^[a-zA-Z0-9_-]{1,100}$/.test(catalogueId))
      throw new CatalogueError("Invalid catalogue.");
    await db
      .delete(catalogueFiles)
      .where(
        catalogueId
          ? and(
              eq(catalogueFiles.id, catalogueId),
              eq(catalogueFiles.productId, productId),
            )
          : eq(catalogueFiles.productId, productId),
      );
    return NextResponse.json({ removed: true }, { headers });
  } catch (error) {
    return failure(error);
  }
}
