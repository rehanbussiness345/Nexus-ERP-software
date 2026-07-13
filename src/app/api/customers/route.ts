import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { customers } from "@/db/schema";
import { getUserFromRequest } from "@/lib/auth";
import { eq, sql, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const cond = payload.companyId ? eq(customers.companyId, payload.companyId) : undefined;
  const data = await db.select().from(customers).where(cond).orderBy(desc(customers.createdAt));
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const [row] = await db.insert(customers).values({ ...body, companyId: payload.companyId }).returning();
  return NextResponse.json(row, { status: 201 });
}
