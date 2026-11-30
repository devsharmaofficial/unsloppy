import {and,eq} from 'drizzle-orm';
import {put} from '@vercel/blob';
import {getDb} from '../../../../../db';
import {files,orders} from '../../../../../db/schema';
import {getCurrentMember} from '../../../../../lib/auth-server';

const allowed=new Set(['image/png','image/jpeg','image/webp','application/pdf','text/plain','video/mp4','video/quicktime','audio/mpeg','audio/wav']);
const maxBytes=10*1024*1024;
function safeName(value:string){return value.normalize('NFKC').replace(/[^a-zA-Z0-9._-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,120)||'file';}

export async function GET(request:Request,context:{params:Promise<{id:string}>}){
 const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});const {id}=await context.params;const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();if(!order||(order.customerId!==member.id&&order.creatorId!==member.id))return Response.json({error:'Order not found.'},{status:404});return Response.json({files:await db.select().from(files).where(eq(files.orderId,id)).all()});
}
export async function POST(request:Request,context:{params:Promise<{id:string}>}){
 const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});const {id}=await context.params;const db=getDb();const order=await db.select().from(orders).where(eq(orders.id,id)).get();if(!order||(order.customerId!==member.id&&order.creatorId!==member.id))return Response.json({error:'Order not found.'},{status:404});const form=await request.formData();const input=form.get('file');if(!(input instanceof File))return Response.json({error:'Choose a file.'},{status:400});if(input.size>maxBytes)return Response.json({error:'Files must be 10 MB or smaller.'},{status:413});if(!allowed.has(input.type))return Response.json({error:'This file type is not supported.'},{status:415});if(!process.env.BLOB_READ_WRITE_TOKEN)return Response.json({error:'File storage is not configured yet.'},{status:503});const objectKey=`orders/${id}/${member.id}/${crypto.randomUUID()}-${safeName(input.name)}`;const blob=await put(objectKey,input,{access:'private',addRandomSuffix:false,contentType:input.type});const file={id:crypto.randomUUID(),orderId:id,ownerId:member.id,deliveryId:null,objectKey:blob.pathname,name:input.name,mimeType:input.type,sizeBytes:input.size,createdAt:Date.now()};await db.insert(files).values(file);return Response.json({file},{status:201});
}
