import { and, eq } from "drizzle-orm";
import { getDb } from "../../../../../db";
import { orders, payments } from "../../../../../db/schema";
import { getCurrentMember } from "../../../../../lib/auth-server";

/** Cancel a customer request before delivery and refund a paid Stripe checkout. */
export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const member = await getCurrentMember(request);
  if (!member) return Response.json({ error: "Sign in required." }, { status: 401 });
  const { id } = await context.params;
  const db = getDb();
  const order = await db.select().from(orders).where(eq(orders.id, id)).get();
  if (!order || order.customerId !== member.id) return Response.json({ error: "Order not found." }, { status: 404 });
  if (["delivered", "revision_requested", "completed", "cancelled"].includes(order.status)) {
    return Response.json({ error: "This request can no longer be cancelled." }, { status: 409 });
  }

  const paid = await db.select().from(payments).where(and(eq(payments.orderId, id), eq(payments.status, "paid"))).get();
  if (paid) {
    if (!process.env.STRIPE_SECRET_KEY) return Response.json({ error: "Payments are not configured yet." }, { status: 503 });
    if (!paid.providerPaymentId) return Response.json({ error: "The payment is missing its Stripe checkout reference." }, { status: 409 });
    const sessionResponse = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(paid.providerPaymentId)}?expand[]=payment_intent`, { headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` } });
    if (!sessionResponse.ok) return Response.json({ error: "Stripe could not verify this payment." }, { status: 502 });
    const session = await sessionResponse.json() as { payment_intent?: string | { id?: string } };
    const paymentIntent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
    if (!paymentIntent) return Response.json({ error: "This payment cannot be refunded automatically." }, { status: 409 });
    const refundResponse = await fetch("https://api.stripe.com/v1/refunds", { method: "POST", headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ payment_intent: paymentIntent, reason: "requested_by_customer" }) });
    if (!refundResponse.ok) return Response.json({ error: "Stripe could not issue the refund. No changes were made." }, { status: 502 });
    await db.update(payments).set({ status: "refunded", updatedAt: Date.now() }).where(eq(payments.id, paid.id));
  }

  const updated = await db.update(orders).set({ status: "cancelled", updatedAt: Date.now(), version: order.version + 1 }).where(and(eq(orders.id, id), eq(orders.version, order.version))).returning().get();
  if (!updated) return Response.json({ error: "This request changed in another tab. Refresh and try again." }, { status: 409 });
  return Response.json({ order: updated, refunded: Boolean(paid) });
}
