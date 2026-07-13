import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users, companies } from "@/db/schema";
import { hashPassword, signToken } from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { firstName, lastName, email, password, companyName, role } = await req.json();
    if (!firstName || !email || !password) {
      return NextResponse.json({ error: "First name, email, and password are required" }, { status: 400 });
    }

    const existing = await db.select().from(users).where(eq(users.email, email)).limit(1);
    if (existing.length > 0) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const hashed = await hashPassword(password);
    let companyId: string | null = null;

    if (companyName) {
      const [company] = await db.insert(companies).values({ name: companyName }).returning();
      companyId = company.id;
    }

    const finalRole = role || (companyName ? "company_admin" : "employee");

    const [user] = await db.insert(users).values({
      firstName,
      lastName: lastName || "",
      email,
      password: hashed,
      companyId,
      role: finalRole,
    }).returning();

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role || "employee",
      companyId: user.companyId,
    });

    const res = NextResponse.json({
      user: { id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role, companyId: user.companyId },
      token,
    });
    res.cookies.set("erp_token", token, { httpOnly: true, secure: false, sameSite: "lax", maxAge: 60 * 60 * 24 * 7, path: "/" });
    return res;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
