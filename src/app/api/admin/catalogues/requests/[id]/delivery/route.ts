import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { retryCatalogueDelivery } from "@/lib/catalogues";
import { CatalogueError } from "@/lib/catalogue-validation";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers },
    );
  if (
    request.headers.get("origin") &&
    request.headers.get("origin") !== new URL(request.url).origin
  )
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403, headers },
    );
  const { id } = await context.params;
  if (!/^[a-f0-9]{64}$/.test(id))
    return NextResponse.json(
      { error: "Invalid downloader record." },
      { status: 400, headers },
    );
  try {
    const delivery = await retryCatalogueDelivery(id);
    return NextResponse.json({ delivery }, { headers });
  } catch (error) {
    console.error(
      "[Catalogue delivery retry] Failed",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      {
        error:
          error instanceof CatalogueError
            ? error.message
            : "Could not retry catalogue delivery.",
      },
      { status: error instanceof CatalogueError ? error.status : 503, headers },
    );
  }
}
