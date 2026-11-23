import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { websitePages } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getPageRecord, getWebsitePageDefinition } from "@/lib/cms";
import { validatePageValues } from "@/lib/cms-validation";
import { and, eq, sql } from "drizzle-orm";

type Context = { params: Promise<{ id: string }> };
const unavailable = () =>
  NextResponse.json(
    {
      error:
        "Page storage is unavailable. Ensure the website_pages database migration has been applied.",
    },
    { status: 503 },
  );

export async function GET(_request: NextRequest, { params }: Context) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Please sign in to continue." },
      { status: 401 },
    );
  const { id } = await params;
  if (!(await getWebsitePageDefinition(id)))
    return NextResponse.json({ error: "Page not found." }, { status: 404 });
  try {
    return NextResponse.json(await getPageRecord(id), {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return unavailable();
  }
}

export async function PUT(request: NextRequest, { params }: Context) {
  if (!(await getSession()))
    return NextResponse.json(
      { error: "Please sign in to continue." },
      { status: 401 },
    );
  if (request.headers.get("origin") !== request.nextUrl.origin)
    return NextResponse.json(
      { error: "Invalid request origin." },
      { status: 403 },
    );
  const { id } = await params;
  const page = await getWebsitePageDefinition(id);
  if (!page)
    return NextResponse.json({ error: "Page not found." }, { status: 404 });
  if (!db) return unavailable();
  const bodyText = await request.text();
  if (bodyText.length > 1024 * 1024)
    return NextResponse.json(
      { error: "Page content is too large." },
      { status: 413 },
    );
  let body;
  let values;
  try {
    body = JSON.parse(bodyText);
    if (
      !body ||
      !["draft", "publish"].includes(body.action) ||
      !Number.isSafeInteger(body.revision) ||
      body.revision < 0
    )
      throw new Error("Invalid save request.");
    values = validatePageValues(page, body.values);
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Invalid page content.",
      },
      { status: 400 },
    );
  }
  try {
    const now = new Date();
    const publish = body.action === "publish";
    // Updating an existing revision must never recreate a deleted record.
    const [saved] =
      body.revision === 0
        ? await db
            .insert(websitePages)
            .values({
              id,
              draft: values,
              published: publish ? values : {},
              revision: 1,
              updatedAt: now,
              publishedAt: publish ? now : null,
            })
            .onConflictDoNothing()
            .returning()
        : await db
            .update(websitePages)
            .set({
              draft: values,
              ...(publish ? { published: values, publishedAt: now } : {}),
              updatedAt: now,
              revision: sql`${websitePages.revision} + 1`,
            })
            .where(
              and(
                eq(websitePages.id, id),
                eq(websitePages.revision, body.revision),
              ),
            )
            .returning();
    if (!saved)
      return NextResponse.json(
        {
          error:
            "This page was changed in another editor. Copy your changes before reloading to get the latest version.",
        },
        { status: 409 },
      );
    if (publish) {
      revalidatePath("/", "layout");
    }
    return NextResponse.json(
      {
        draft: saved.draft,
        published: saved.published,
        revision: saved.revision,
        updatedAt: saved.updatedAt.toISOString(),
        publishedAt: saved.publishedAt?.toISOString() ?? null,
      },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    console.error(
      "[Page save]",
      error instanceof Error ? error.message : "Unknown error",
    );
    return unavailable();
  }
}
