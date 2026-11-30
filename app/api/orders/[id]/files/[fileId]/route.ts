import {and,eq} from 'drizzle-orm';
import {get} from '@vercel/blob';
import {getDb} from '../../../../../../db';
import {files,orders} from '../../../../../../db/schema';
import {getCurrentMember} from '../../../../../../lib/auth-server';

export async function GET(request:Request,context:{params:Promise<{id:string;fileId:string}>}){
 const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});const {id,fileId}=await context.params;const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();const file=await db.select().from(files).where(and(eq(files.id,fileId),eq(files.orderId,id))).get();if(!order||!file||(order.customerId!==member.id&&order.creatorId!==member.id))return Response.json({error:'File not found.'},{status:404});if(!process.env.BLOB_READ_WRITE_TOKEN)return Response.json({error:'File storage is not configured yet.'},{status:503});const result=await get(file.objectKey,{access:'private'});if(!result)return Response.json({error:'File not found.'},{status:404});const safeDownloadName=file.name.replace(/["\r\n]/g,'');return new Response(result.stream,{headers:{'content-type':file.mimeType,'content-disposition':`attachment; filename="${safeDownloadName}"`}});
}
