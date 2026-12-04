import {and,eq,isNull,or} from 'drizzle-orm';
import {getDb} from '../../../../db';
import {orders,payments} from '../../../../db/schema';
import {getCurrentMember} from '../../../../lib/auth-server';

export async function GET(request:Request){
  try {
    const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});
    if(member.role!=='creator')return Response.json({error:'Creator access required.'},{status:403});
    const db=getDb();const tasks=await db.select().from(orders).where(or(and(eq(orders.status,'requested'),isNull(orders.creatorId)),eq(orders.creatorId,member.id))).all();
    const paymentsReady=Boolean(process.env.STRIPE_SECRET_KEY&&process.env.PAYMENT_WEBHOOK_SECRET);
    return Response.json({tasks:paymentsReady?tasks:tasks.filter(task=>task.budgetCents===0)});
  } catch (error) {
    console.error('creator tasks', error);
    return Response.json({error:'Creator tasks are temporarily unavailable.'},{status:503});
  }
}

export async function POST(request:Request){
  const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});
  if(member.role!=='creator')return Response.json({error:'Creator access required.'},{status:403});
  const body=await request.json() as {orderId?:string};if(!body.orderId)return Response.json({error:'Order id is required.'},{status:400});
  const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,body.orderId)).get();
  if(!order)return Response.json({error:'Task not found.'},{status:404});
  if(order.customerId===member.id)return Response.json({error:'You cannot accept your own task.'},{status:403});
  if(order.status!=='requested'||order.creatorId)return Response.json({error:'This task has already been claimed.'},{status:409});
  if(order.budgetCents>0){
    let paid;
    try { paid=await db.select({id:payments.id}).from(payments).where(and(eq(payments.orderId,order.id),eq(payments.status,'paid'))).get(); }
    catch (error) { console.error('creator payment check', error); return Response.json({error:'Payment verification is temporarily unavailable. Please try again later.'},{status:503}); }
    if(!paid)return Response.json({error:'This request is waiting for payment confirmation.'},{status:409});
  }
  const updated=await db.update(orders).set({creatorId:member.id,status:'accepted',updatedAt:Date.now(),version:order.version+1}).where(and(eq(orders.id,body.orderId),eq(orders.status,'requested'),isNull(orders.creatorId))).returning().get();
  if(!updated)return Response.json({error:'This task was claimed by another creator.'},{status:409});return Response.json({order:updated});
}
