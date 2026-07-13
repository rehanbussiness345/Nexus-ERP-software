import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { expenses } from "@/db/schema";
import { getUserFromRequest } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const cond = payload.companyId ? eq(expenses.companyId, payload.companyId) : undefined;
  const data = await db.select().from(expenses).where(cond).orderBy(desc(expenses.createdAt));
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const [row] = await db.insert(expenses).values({
    ...body,
    companyId: payload.companyId,
    userId: payload.userId,
    expenseDate: body.expenseDate || new Date().toISOString().slice(0, 10),
  }).returning();
  return NextResponse.json(row, { status: 201 });
}
