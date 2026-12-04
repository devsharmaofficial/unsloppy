import {and,eq} from 'drizzle-orm';
import {getDb} from '../../../../../db';
import {orders} from '../../../../../db/schema';
import {getCurrentMember} from '../../../../../lib/auth-server';

export async function POST(request:Request){
  const member=await getCurrentMember(request);
  if(!member)return Response.json({error:'Sign in required.'},{status:401});
  if(member.role!=='creator')return Response.json({error:'Creator access required.'},{status:403});
  const body=await request.json() as {orderId?:string;version?:number};
  if(!body.orderId)return Response.json({error:'Task id is required.'},{status:400});
  const db=getDb();
  const order=await db.select().from(orders).where(eq(orders.id,body.orderId)).get();
  if(!order||order.creatorId!==member.id)return Response.json({error:'Task not found.'},{status:404});
  if(order.status!=='accepted')return Response.json({error:'Only an accepted task can be left.'},{status:409});
  if(body.version!==undefined&&body.version!==order.version)return Response.json({error:'This task changed in another tab. Refresh and try again.'},{status:409});
  const updated=await db.update(orders).set({creatorId:null,status:'requested',updatedAt:Date.now(),version:order.version+1}).where(and(eq(orders.id,order.id),eq(orders.creatorId,member.id),eq(orders.version,order.version))).returning().get();
  if(!updated)return Response.json({error:'This task changed in another tab. Refresh and try again.'},{status:409});
  return Response.json({order:updated});
}
