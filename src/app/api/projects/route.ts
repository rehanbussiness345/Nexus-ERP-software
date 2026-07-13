import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { getUserFromRequest } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const cond = payload.companyId ? eq(projects.companyId, payload.companyId) : undefined;
  const data = await db.select().from(projects).where(cond).orderBy(desc(projects.createdAt));
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const [row] = await db.insert(projects).values({
    ...body,
    companyId: payload.companyId,
    managerId: body.managerId || payload.userId,
  }).returning();
  return NextResponse.json(row, { status: 201 });
}
