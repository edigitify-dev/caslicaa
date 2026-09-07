import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { eq } from "drizzle-orm";
import {
  hashPassword,
  verifyPassword,
  signToken,
  sessionCookieOptions,
} from "@/lib/auth";
import { cookies } from "next/headers";

// ─── POST /api/admin/auth/login ───────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const submittedEmail = String(email).trim().toLowerCase();
    const envEmail = (process.env.ADMIN_EMAIL ?? "admin@casilica.com")
      .trim()
      .toLowerCase();
    const envPassword = process.env.ADMIN_PASSWORD ?? "admin123";

    // The env admin is useful for first-time setup and remains available even
    // when a database is configured but has not been migrated or seeded yet.
    if (submittedEmail === envEmail && password === envPassword) {
      const token = await signToken({ adminId: 0, email: envEmail, name: "Admin" });
      const cookieStore = await cookies();
      cookieStore.set(sessionCookieOptions(token));
      return NextResponse.json({ success: true });
    }

    if (!db) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const [user] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.email, submittedEmail))
      .limit(1);

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = await signToken({
      adminId: user.id,
      email: user.email,
      name: user.name,
    });

    const cookieStore = await cookies();
    cookieStore.set(sessionCookieOptions(token));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[AUTH LOGIN]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
