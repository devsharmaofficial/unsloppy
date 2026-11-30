import {eq} from 'drizzle-orm';
import {getDb} from '../../../../db';
import {payments} from '../../../../db/schema';

const encoder=new TextEncoder();
async function hmac(secret:string,payload:string){const key=await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,encoder.encode(payload)))).map(byte=>byte.toString(16).padStart(2,'0')).join('');}
function safeEqual(a:string,b:string){if(a.length!==b.length)return false;let result=0;for(let i=0;i<a.length;i++)result|=a.charCodeAt(i)^b.charCodeAt(i);return result===0;}

export async function POST(request:Request){
 if(!process.env.PAYMENT_WEBHOOK_SECRET)return Response.json({error:'Payment webhook is not configured.'},{status:503});
 const payload=await request.text();const signature=request.headers.get('stripe-signature');if(!signature)return Response.json({error:'Missing Stripe signature.'},{status:401});const timestamp=signature.split(',').find(part=>part.startsWith('t='))?.slice(2);const provided=signature.split(',').find(part=>part.startsWith('v1='))?.slice(3);if(!timestamp||!provided||Math.abs(Date.now()/1000-Number(timestamp))>300)return Response.json({error:'Invalid webhook timestamp.'},{status:401});const expected=await hmac(process.env.PAYMENT_WEBHOOK_SECRET,`${timestamp}.${payload}`);if(!safeEqual(expected,provided))return Response.json({error:'Invalid webhook signature.'},{status:401});
 const event=JSON.parse(payload) as {type?:string;data?:{object?:{id?:string;metadata?:{paymentId?:string};payment_status?:string}}};const object=event.data?.object;const paymentId=object?.metadata?.paymentId;if(!paymentId)return Response.json({ok:true});const status=event.type==='checkout.session.completed'&&object?.payment_status==='paid'?'paid':event.type==='checkout.session.expired'||event.type==='payment_intent.payment_failed'?'failed':null;if(!status)return Response.json({ok:true});const db=getDb();const payment=await db.select().from(payments).where(eq(payments.id,paymentId)).get();if(!payment)return Response.json({error:'Payment not found.'},{status:404});if(payment.status===status)return Response.json({ok:true});await db.update(payments).set({status,providerPaymentId:object?.id??payment.providerPaymentId,updatedAt:Date.now()}).where(eq(payments.id,payment.id));return Response.json({ok:true});
}
