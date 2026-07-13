import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const JWT_SECRET = process.env.JWT_SECRET || "erp-secret-key-change-in-production-2024";

export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
  companyId: string | null;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(password, hashed);
}

export function signToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch {
    return null;
  }
}

export function getTokenFromHeaders(headers: Headers): string | null {
  const auth = headers.get("authorization");
  if (auth?.startsWith("Bearer ")) return auth.slice(7);
  const cookie = headers.get("cookie");
  if (cookie) {
    const match = cookie.match(/erp_token=([^;]+)/);
    if (match) return match[1];
  }
  return null;
}

export function getUserFromRequest(headers: Headers): JWTPayload | null {
  const token = getTokenFromHeaders(headers);
  if (!token) return null;
  return verifyToken(token);
}

export const ROLE_PERMISSIONS: Record<string, string[]> = {
  super_admin: ["*"],
  company_admin: ["dashboard","accounting","sales","purchases","inventory","crm","hr","projects","expenses","assets","reports","settings","users"],
  accountant: ["dashboard","accounting","reports","expenses"],
  sales_manager: ["dashboard","sales","crm","reports","customers"],
  purchase_manager: ["dashboard","purchases","reports","vendors"],
  inventory_manager: ["dashboard","inventory","reports","products"],
  hr_manager: ["dashboard","hr","reports","employees"],
  employee: ["dashboard","projects","expenses","leave"],
  customer: ["dashboard","invoices","orders","payments"],
  vendor: ["dashboard","purchase_orders","bills","payments"],
};

export function hasPermission(role: string, module: string): boolean {
  const perms = ROLE_PERMISSIONS[role];
  if (!perms) return false;
  return perms.includes("*") || perms.includes(module);
}
