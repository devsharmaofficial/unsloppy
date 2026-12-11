import {z} from 'zod';
import {eq} from 'drizzle-orm';
import {createHmac,timingSafeEqual} from 'node:crypto';
import {getDb} from '@/db';
import {creatorWaitlist} from '@/db/schema';
function sign(value:string){return createHmac('sha256',process.env.WAITLIST_LINK_SECRET!).update(value).digest('base64url');}
function token(id:string){const value=Buffer.from(JSON.stringify({id,exp:Date.now()+30*86400000})).toString('base64url');return value+'.'+sign(value);}
function identity(request:Request){try{const [value,sig]= (request.headers.get('authorization')||'').replace(/^Bearer /,'').split('.');const expected=sign(value);if(!sig||sig.length!==expected.length||!timingSafeEqual(Buffer.from(sig),Buffer.from(expected)))return null;const data=JSON.parse(Buffer.from(value,'base64url').toString());return data.exp>Date.now()?data.id:null;}catch{return null;}}
export async function POST(request:Request){
 if(!process.env.WAITLIST_LINK_SECRET)return Response.json({error:'Creator signup is being set up. Please try again soon.'},{status:503});
 if(request.headers.get('origin')&&request.headers.get('origin')!==new URL(request.url).origin)return Response.json({error:'Please use our website.'},{status:403});
 try{
 const raw=await request.text();if(raw.length>4096)return Response.json({error:'Request too large.'},{status:413});
 const parsed=z.object({email:z.string().trim().toLowerCase().email().max(254)}).safeParse(JSON.parse(raw));
 if(!parsed.success)return Response.json({error:'Enter a valid email.'},{status:400});
 const db=getDb(),email=parsed.data.email,id=crypto.randomUUID();
 const inserted=await db.insert(creatorWaitlist).values({id,email,craft:'pending',createdAt:Date.now()}).onConflictDoNothing({target:creatorWaitlist.email}).returning({id:creatorWaitlist.id});
 const existing=inserted[0]||await db.select({id:creatorWaitlist.id}).from(creatorWaitlist).where(eq(creatorWaitlist.email,email)).get();
 if(!existing)throw new Error('save');
 const key=token(existing.id);let emailSent=false;
 if(process.env.RESEND_API_KEY&&process.env.WAITLIST_EMAIL_FROM&&process.env.NEXT_PUBLIC_SITE_URL){
 const url=new URL('/join',process.env.NEXT_PUBLIC_SITE_URL);url.hash='resume='+key;
 const sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'waitlist-'+existing.id+'-'+Math.floor(Date.now()/86400000)},body:JSON.stringify({from:process.env.WAITLIST_EMAIL_FROM,to:[email],subject:'Your spot on the Unsloppy creator waitlist',text:'You’re on the list. Tell us about your work whenever you’re ready:\n'+url.toString()+'\nThis personal link expires in 30 days. Keep it private.'}),signal:AbortSignal.timeout(10000)}).catch(()=>null);
 emailSent=!!sent?.ok;
 }
 return Response.json({ok:true,emailSent,token:inserted.length?key:undefined});
 }catch{return Response.json({error:'We couldn’t save your spot. Please try again.'},{status:503});}
}
export async function PATCH(request:Request){
 const id=identity(request);if(!id)return Response.json({error:'This link has expired. Join again to request a new email link.'},{status:401});
 try{const raw=await request.text();if(raw.length>4096)return Response.json({error:'Request too large.'},{status:413});
 const data=z.object({craft:z.enum(['writing','photo','design','video']),portfolio:z.union([z.literal(''),z.string().url().max(500).refine(v=>/^https?:\/\//i.test(v))])}).safeParse(JSON.parse(raw));
 if(!data.success)return Response.json({error:'Check your craft and work link.'},{status:400});
 const rows=await getDb().update(creatorWaitlist).set(data.data).where(eq(creatorWaitlist.id,id)).returning({id:creatorWaitlist.id});
 return rows.length?Response.json({ok:true}):Response.json({error:'This signup was not found.'},{status:404});
 }catch{return Response.json({error:'Couldn’t save. Please try again.'},{status:503});}
}
