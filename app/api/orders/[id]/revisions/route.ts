import {and,eq} from 'drizzle-orm';
import {getDb} from '../../../../../db';
import {orders,revisions} from '../../../../../db/schema';
import {getCurrentMember} from '../../../../../lib/auth-server';

export async function GET(request:Request,context:{params:Promise<{id:string}>}){
  const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});
  const {id}=await context.params;const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();
  if(!order||(order.customerId!==member.id&&order.creatorId!==member.id))return Response.json({error:'Order not found.'},{status:404});
  return Response.json({revisions:await db.select().from(revisions).where(eq(revisions.orderId,id)).all()});
}

export async function POST(request:Request,context:{params:Promise<{id:string}>}){
  const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});
  const {id}=await context.params;const body=await request.json() as {note?:string;deliveryId?:string};const note=body.note?.trim();
  if(!note||note.length<3)return Response.json({error:'Please describe the change you need.'},{status:400});
  const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();
  if(!order||order.customerId!==member.id)return Response.json({error:'Only the customer can request a revision.'},{status:403});
  if(order.status!=='delivered')return Response.json({error:'A revision can only be requested after delivery.'},{status:409});
  const revision={id:crypto.randomUUID(),orderId:id,deliveryId:body.deliveryId??null,requestedBy:member.id,note,status:'requested' as const,createdAt:Date.now(),resolvedAt:null};
  await db.insert(revisions).values(revision);await db.update(orders).set({status:'revision_requested',updatedAt:Date.now(),version:order.version+1}).where(and(eq(orders.id,id),eq(orders.version,order.version)));
  return Response.json({revision},{status:201});
}
