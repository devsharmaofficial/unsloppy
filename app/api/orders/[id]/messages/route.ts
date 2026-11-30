import {asc,eq} from 'drizzle-orm';
import {getDb} from '../../../../../db';
import {messages,orders} from '../../../../../db/schema';
import {getCurrentMember} from '../../../../../lib/auth-server';

async function participant(request:Request,id:string){const member=await getCurrentMember(request);if(!member)return {error:Response.json({error:'Sign in required.'},{status:401})};const order=await getDb().select().from(orders).where(eq(orders.id,id)).get();if(!order||(order.customerId!==member.id&&order.creatorId!==member.id))return {error:Response.json({error:'Order not found.'},{status:404})};return {member,order};}
export async function GET(request:Request,context:{params:Promise<{id:string}>}){const {id}=await context.params;const access=await participant(request,id);if('error'in access)return access.error;const thread=await getDb().select().from(messages).where(eq(messages.orderId,id)).orderBy(asc(messages.createdAt)).all();return Response.json({messages:thread});}
export async function POST(request:Request,context:{params:Promise<{id:string}>}){const {id}=await context.params;const access=await participant(request,id);if('error'in access)return access.error;const body=await request.json() as {body?:string};const text=body.body?.trim();if(!text||text.length>4000)return Response.json({error:'Message must be between 1 and 4,000 characters.'},{status:400});const message={id:crypto.randomUUID(),orderId:id,senderId:access.member.id,body:text,createdAt:Date.now()};await getDb().insert(messages).values(message);return Response.json({message},{status:201});}
