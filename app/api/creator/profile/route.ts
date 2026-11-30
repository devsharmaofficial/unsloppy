import {eq} from 'drizzle-orm';
import {getDb} from '../../../../db';
import {creatorProfiles,members} from '../../../../db/schema';
import {getCurrentMember} from '../../../../lib/auth-server';

const categories=new Set(['writing','photo','design','video']);
export async function GET(request:Request){
 const member=await getCurrentMember(request);if(!member||member.role!=='creator')return Response.json({error:'Creator access required.'},{status:403});const profile=await getDb().select().from(creatorProfiles).where(eq(creatorProfiles.memberId,member.id)).get();return Response.json({profile:profile??null,member:{id:member.id,name:member.name,email:member.email}});
}
export async function PUT(request:Request){
 const member=await getCurrentMember(request);if(!member)return Response.json({error:'Sign in required.'},{status:401});const body=await request.json() as {name?:string;category?:string;bio?:string;style?:string;portfolio?:string;priceCents?:number;published?:boolean};const name=body.name?.trim();const category=body.category;const bio=body.bio?.trim();const style=body.style?.trim();const price=body.priceCents;if(!name||name.length>80||!category||!categories.has(category)||!bio||bio.length<30||bio.length>1000||!style||style.length>120||typeof price!=='number'||!Number.isInteger(price)||price<500||price>100000)return Response.json({error:'Add a valid name, craft, bio, style, and price.'},{status:400});if(body.portfolio&&!/^https:\/\/.+\..+/.test(body.portfolio))return Response.json({error:'Portfolio links must start with https://.'},{status:400});const db=getDb();await db.update(members).set({name,role:'creator',updatedAt:Date.now()}).where(eq(members.id,member.id));const values={memberId:member.id,category:category as 'writing'|'photo'|'design'|'video',bio,style,portfolio:body.portfolio?.trim()||null,priceCents:price,currency:'USD',published:Boolean(body.published),updatedAt:Date.now()};const existing=await db.select().from(creatorProfiles).where(eq(creatorProfiles.memberId,member.id)).get();if(existing)await db.update(creatorProfiles).set(values).where(eq(creatorProfiles.memberId,member.id));else await db.insert(creatorProfiles).values(values);return Response.json({profile:await db.select().from(creatorProfiles).where(eq(creatorProfiles.memberId,member.id)).get()});
}
