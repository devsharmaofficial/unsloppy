import {eq} from 'drizzle-orm';
import {getDb} from '../../../../db';
import {orders,payments} from '../../../../db/schema';

export async function POST(request:Request){
 if(!process.env.PAYMENT_WEBHOOK_SECRET)return Response.json({error:'Payment webhook is not configured.'},{status:503});
 const signature=request.headers.get('x-payment-signature');if(!signature||signature!==process.env.PAYMENT_WEBHOOK_SECRET)return Response.json({error:'Invalid webhook signature.'},{status:401});
 const body=await request.json() as {paymentId?:string;providerPaymentId?:string;status?:'paid'|'failed'|'refunded'};if(!body.paymentId||!body.status)return Response.json({error:'Invalid payment event.'},{status:400});
 const db=getDb();const payment=await db.select().from(payments).where(eq(payments.id,body.paymentId)).get();if(!payment)return Response.json({error:'Payment not found.'},{status:404});if(payment.status===body.status)return Response.json({ok:true});const now=Date.now();await db.update(payments).set({status:body.status,providerPaymentId:body.providerPaymentId??payment.providerPaymentId,updatedAt:now}).where(eq(payments.id,payment.id));if(body.status==='paid'){const order=await db.select().from(orders).where(eq(orders.id,payment.orderId)).get();if(order&&order.status==='requested')await db.update(orders).set({status:'accepted',updatedAt:now,version:order.version+1}).where(eq(orders.id,order.id));}return Response.json({ok:true});
}
