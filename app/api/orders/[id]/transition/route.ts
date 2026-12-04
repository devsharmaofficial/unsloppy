import {eq} from 'drizzle-orm';
import {getDb} from '../../../../../db';
import {orders} from '../../../../../db/schema';
import {getCurrentMember} from '../../../../../lib/auth-server';

const transitions:Record<string,string[]>={
  draft:['requested','cancelled'],
  cancelled:['requested'],
  requested:['accepted','cancelled'],accepted:['delivered','cancelled'],delivered:['revision_requested','completed'],revision_requested:['delivered','cancelled'],
};

export async function POST(request:Request,context:{params:Promise<{id:string}>}){
  const member=await getCurrentMember(request); if(!member)return Response.json({error:'Sign in required.'},{status:401});
  const {id}=await context.params; const body=await request.json() as {status?:string;to?:string;version?:number};
  const next=body.to??body.status; if(!next)return Response.json({error:'A target status is required.'},{status:400});
  const db=getDb(); const order=await db.select().from(orders).where(eq(orders.id,id)).get();
  if(!order || (order.customerId!==member.id && order.creatorId!==member.id))return Response.json({error:'Order not found.'},{status:404});
  const creatorAction=['accepted','delivered'].includes(next); const customerAction=['revision_requested','completed','cancelled'].includes(next);
  if((creatorAction&&member.role!=='creator')||(customerAction&&member.role!=='customer'))return Response.json({error:'This action is not available for your account.'},{status:403});
  if((creatorAction&&order.creatorId!==member.id)||(customerAction&&order.customerId!==member.id))return Response.json({error:'You cannot make this transition.'},{status:403});
  if(!transitions[order.status]?.includes(next))return Response.json({error:`Cannot move from ${order.status} to ${next}.`},{status:409});
  if(body.version!==undefined&&body.version!==order.version)return Response.json({error:'This request changed in another tab. Refresh and try again.'},{status:409});
  const updated=await db.update(orders).set({status:next as typeof order.status,updatedAt:Date.now(),version:order.version+1}).where(eq(orders.id,id)).returning().get();
  return Response.json({order:updated});
}
