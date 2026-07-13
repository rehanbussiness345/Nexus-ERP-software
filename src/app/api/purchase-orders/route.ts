import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { purchaseOrders } from "@/db/schema";
import { getUserFromRequest } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";
import { generateNumber } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const cond = payload.companyId ? eq(purchaseOrders.companyId, payload.companyId) : undefined;
  const data = await db.select().from(purchaseOrders).where(cond).orderBy(desc(purchaseOrders.createdAt));
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const [row] = await db.insert(purchaseOrders).values({
    ...body,
    companyId: payload.companyId,
    orderNumber: body.orderNumber || generateNumber("PO"),
    orderDate: body.orderDate || new Date().toISOString().slice(0, 10),
  }).returning();
  return NextResponse.json(row, { status: 201 });
}
