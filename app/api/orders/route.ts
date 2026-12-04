import { desc, eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { orders } from "../../../db/schema";
import { getCurrentMember } from "../../../lib/auth-server";

export async function GET(request: Request) {
  const member = await getCurrentMember(request);
  if (!member) return Response.json({ error: "Sign in required." }, { status: 401 });
  const rows = await getDb().select().from(orders).where(member.role === "customer" ? eq(orders.customerId, member.id) : eq(orders.creatorId, member.id)).orderBy(desc(orders.updatedAt)).all();
  return Response.json({ orders: rows });
}

export async function POST(request: Request) {
  const member = await getCurrentMember(request);
  if (!member) return Response.json({ error: "Sign in required." }, { status: 401 });
  if (member.role !== "customer") return Response.json({ error: "Customer access required." }, { status: 403 });
  const body = await request.json() as { title?: string; description?: string; category?: "writing" | "photo" | "design" | "video"; vibe?: string; budgetCents?: number; currency?: string };
  if (!body.title?.trim() || !body.description?.trim() || !body.category || !Number.isInteger(body.budgetCents) || (body.budgetCents ?? 0) < 0) return Response.json({ error: "Title, description, category, and a valid budget are required." }, { status: 400 });
  const now = Date.now();
  const order = { id: crypto.randomUUID(), customerId: member.id, title: body.title.trim(), description: body.description.trim(), category: body.category, vibe: body.vibe?.trim() || "open", budgetCents: body.budgetCents!, currency: body.currency || "USD", status: "draft" as const, version: 1, createdAt: now, updatedAt: now };
  await getDb().insert(orders).values(order);
  return Response.json({ order }, { status: 201 });
}
