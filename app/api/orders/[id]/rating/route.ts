import {eq} from 'drizzle-orm';
import {getDb} from '../../../../../db';
import {orders,ratings} from '../../../../../db/schema';
import {getCurrentMember} from '../../../../../lib/auth-server';

export async function GET(request:Request,context:{params:Promise<{id:string}>}){
  const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});
  const {id}=await context.params;const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();
  if(!order||(order.customerId!==member.id&&order.creatorId!==member.id))return Response.json({error:'Order not found.'},{status:404});
  return Response.json({rating:await db.select().from(ratings).where(eq(ratings.orderId,id)).get()??null});
}
export async function POST(request:Request,context:{params:Promise<{id:string}>}){
  const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});
  const {id}=await context.params;const body=await request.json() as {score?:number;note?:string};const score=body.score;
  if(typeof score!=='number'||!Number.isInteger(score)||score<1||score>5)return Response.json({error:'Choose a rating from 1 to 5.'},{status:400});
  const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();
  if(!order||order.customerId!==member.id)return Response.json({error:'Order not found.'},{status:404});
  if(order.status!=='completed')return Response.json({error:'You can rate a request after it is completed.'},{status:409});
  if(!order.creatorId)return Response.json({error:'This request has no assigned creator.'},{status:409});
  const existing=await db.select().from(ratings).where(eq(ratings.orderId,id)).get();if(existing)return Response.json({rating:existing});
  const rating={id:crypto.randomUUID(),orderId:id,customerId:member.id,creatorId:order.creatorId,score,note:(body.note??'').trim().slice(0,1000),createdAt:Date.now()};await db.insert(ratings).values(rating);return Response.json({rating},{status:201});
}
