import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { invoices } from "@/db/schema";
import { getUserFromRequest } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";
import { generateNumber } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const cond = payload.companyId ? eq(invoices.companyId, payload.companyId) : undefined;
  const data = await db.select().from(invoices).where(cond).orderBy(desc(invoices.createdAt));
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const payload = getUserFromRequest(req.headers);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const invoiceNumber = body.invoiceNumber || generateNumber("INV");
  const subtotal = Number(body.subtotal || 0);
  const taxAmount = Number(body.taxAmount || 0);
  const discount = Number(body.discount || 0);
  const total = subtotal + taxAmount - discount;
  const [row] = await db.insert(invoices).values({
    ...body,
    companyId: payload.companyId,
    invoiceNumber,
    subtotal: String(subtotal),
    taxAmount: String(taxAmount),
    discount: String(discount),
    total: String(total),
    issueDate: body.issueDate || new Date().toISOString().slice(0, 10),
    dueDate: body.dueDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  }).returning();
  return NextResponse.json(row, { status: 201 });
}
