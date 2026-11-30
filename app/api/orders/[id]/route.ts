import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { messages, orders } from "../../../../db/schema";
import { getCurrentMember } from "../../../../lib/auth-server";

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const member = await getCurrentMember(request); if (!member) return Response.json({ error: "Sign in required." }, { status: 401 });
  const { id } = await context.params; const order = await getDb().select().from(orders).where(eq(orders.id, id)).get();
  if (!order || (order.customerId !== member.id && order.creatorId !== member.id)) return Response.json({ error: "Order not found." }, { status: 404 });
  const db = getDb();
  const thread = await db.select().from(messages).where(eq(messages.orderId, id)).all();
  return Response.json({ order, messages: thread, member: { id: member.id, role: member.role } });
}
