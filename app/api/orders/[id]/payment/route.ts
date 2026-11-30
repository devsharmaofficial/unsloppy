import {and,eq} from 'drizzle-orm';
import {getDb} from '../../../../../db';
import {orders,payments} from '../../../../../db/schema';
import {getCurrentMember} from '../../../../../lib/auth-server';

export async function GET(request:Request,context:{params:Promise<{id:string}>}){
 const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});const {id}=await context.params;const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();if(!order||order.customerId!==member.id)return Response.json({error:'Order not found.'},{status:404});return Response.json({payments:await db.select().from(payments).where(eq(payments.orderId,id)).all()});
}
export async function POST(request:Request,context:{params:Promise<{id:string}>}){
 const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});const {id}=await context.params;const body=await request.json() as {idempotencyKey?:string};const key=body.idempotencyKey?.trim();if(!key||key.length<12)return Response.json({error:'A unique payment key is required.'},{status:400});const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();if(!order||order.customerId!==member.id)return Response.json({error:'Order not found.'},{status:404});const existing=await db.select().from(payments).where(eq(payments.idempotencyKey,key)).get();if(existing)return Response.json({payment:existing});if(!process.env.STRIPE_SECRET_KEY)return Response.json({error:'Payments are not configured yet.'},{status:503});const now=Date.now();const payment={id:crypto.randomUUID(),orderId:id,provider:'stripe',providerPaymentId:null,idempotencyKey:key,amountCents:order.budgetCents,currency:order.currency,status:'pending' as const,createdAt:now,updatedAt:now};await db.insert(payments).values(payment);return Response.json({payment,checkoutRequired:true},{status:201});
}
