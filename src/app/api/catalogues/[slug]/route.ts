import { NextResponse } from "next/server";
import {
  downloadCatalogue,
  findCatalogue,
  requestCatalogue,
  resendCatalogueCode,
  verifyCatalogueEmail,
} from "@/lib/catalogues";
import { CatalogueError } from "@/lib/catalogue-validation";

export const runtime = "nodejs";
type Context = { params: Promise<{ slug: string }> };
const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
};

function failure(error: unknown) {
  // Query errors may contain contact details, so never log raw errors here.
  if (!(error instanceof CatalogueError))
    console.error(
      "[Catalogue] Request failed",
      error instanceof Error ? error.name : "Unknown error",
    );
  return NextResponse.json(
    {
      error:
        error instanceof CatalogueError
          ? error.message
          : "Catalogue service is temporarily unavailable. Please try again later.",
    },
    { status: error instanceof CatalogueError ? error.status : 503, headers },
  );
}

export async function GET(_request: Request, context: Context) {
  try {
    const { catalogues } = await findCatalogue((await context.params).slug);
    return NextResponse.json(
      {
        available: catalogues.length > 0,
        catalogues: catalogues.map(({ id, label, specifications }) => ({
          id,
          label,
          specifications,
        })),
      },
      { headers },
    );
  } catch (error) {
    return failure(error);
  }
}

export async function POST(request: Request, context: Context) {
  try {
    // Browsers must originate on this site.
    if (
      request.headers.get("origin") &&
      request.headers.get("origin") !== new URL(request.url).origin
    )
      throw new CatalogueError("Invalid request origin.", 403);
    if (
      request.headers
        .get("content-type")
        ?.split(";")[0]
        .trim()
        .toLowerCase() !== "application/json"
    )
      throw new CatalogueError("Expected JSON.", 415);
    if (Number(request.headers.get("content-length")) > 4096)
      throw new CatalogueError("Request is too large.", 413);
    const raw = await request.text();
    if (raw.length > 4096)
      throw new CatalogueError("Request is too large.", 413);
    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      throw new CatalogueError("Invalid request.");
    }
    if (!body || typeof body !== "object" || Array.isArray(body))
      throw new CatalogueError("Invalid request.");
    const { slug } = await context.params;
    if (body.action === "request")
      return NextResponse.json(await requestCatalogue(slug, body), { headers });
    if (body.action === "resend")
      return NextResponse.json(await resendCatalogueCode(slug, body), {
        headers,
      });
    if (body.action === "verify")
      return NextResponse.json(await verifyCatalogueEmail(slug, body), {
        headers,
      });
    if (body.action === "download") {
      const file = await downloadCatalogue(slug, body);
      return new Response(new Uint8Array(file.bytes), {
        headers: {
          ...headers,
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${file.filename}"`,
        },
      });
    }
    throw new CatalogueError("Invalid catalogue action.");
  } catch (error) {
    return failure(error);
  }
}
