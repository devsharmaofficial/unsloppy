import {eq} from 'drizzle-orm';
import {getDb} from '../../../../../db';
import {deliveries,orders} from '../../../../../db/schema';
import {getCurrentMember} from '../../../../../lib/auth-server';

export async function GET(request:Request,context:{params:Promise<{id:string}>}){
  const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});
  const {id}=await context.params;const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();
  if(!order||(order.customerId!==member.id&&order.creatorId!==member.id))return Response.json({error:'Order not found.'},{status:404});
  return Response.json({deliveries:await db.select().from(deliveries).where(eq(deliveries.orderId,id)).all()});
}

export async function POST(request:Request,context:{params:Promise<{id:string}>}){
  const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});
  const {id}=await context.params;const body=await request.json() as {note?:string};const note=body.note?.trim();
  if(!note)return Response.json({error:'Add a delivery note.'},{status:400});
  const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();
  if(!order||order.creatorId!==member.id)return Response.json({error:'Only the assigned creator can deliver work.'},{status:403});
  if(!['accepted','revision_requested'].includes(order.status))return Response.json({error:'This request is not ready for delivery.'},{status:409});
  const delivery={id:crypto.randomUUID(),orderId:id,creatorId:member.id,note,createdAt:Date.now()};await db.insert(deliveries).values(delivery);
  await db.update(orders).set({status:'delivered',updatedAt:Date.now(),version:order.version+1}).where(eq(orders.id,id));
  return Response.json({delivery},{status:201});
}
