import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { employees, users } from "@/db/schema";
import { getUserFromRequest } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const cond = payload.companyId ? eq(employees.companyId, payload.companyId) : undefined;
  const data = await db.select().from(employees).where(cond).orderBy(desc(employees.createdAt));
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const [row] = await db.insert(employees).values({ ...body, companyId: payload.companyId }).returning();
  return NextResponse.json(row, { status: 201 });
}
