import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { hashPassword } from "@/lib/auth";

// POST /api/admin/setup
// One-time seeding: creates the initial admin user.
// Protected by SETUP_SECRET env variable.

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-setup-secret");
  const expectedSecret = process.env.SETUP_SECRET;

  if (!expectedSecret || secret !== expectedSecret) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (!db) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  try {
    const { email, password, name } = await req.json();

    if (!email || !password || !name) {
      return NextResponse.json({ error: "email, password and name are required" }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);
    const [user] = await db
      .insert(adminUsers)
      .values({ email, passwordHash, name })
      .returning({ id: adminUsers.id, email: adminUsers.email, name: adminUsers.name });

    return NextResponse.json({ success: true, user });
  } catch (err) {
    console.error("[SETUP]", err);
    return NextResponse.json({ error: "Failed to create admin user" }, { status: 500 });
  }
}
