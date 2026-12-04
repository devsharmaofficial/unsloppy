'use client';
import {useEffect,useState} from 'react';
import Link from '@/components/native-link';
type Order={id:string;title:string;description:string;category:string;vibe:string;budgetCents:number;status:string;version:number};
type Item={id:string;note:string;status?:string;createdAt:number};
type Message={id:string;body:string;createdAt:number};
type Payment={id:string;status:'pending'|'paid'|'failed'|'refunded';providerPaymentId?:string|null};
type Rating={score:number;note:string};
async function readJson<T>(response:Response):Promise<T>{const text=await response.text();if(!text.trim())return {} as T;try{return JSON.parse(text) as T;}catch{throw new Error(`Request failed (${response.status}). Please try again.`);}}
export default function CustomerOrder({params}:{params:Promise<{id:string}>}){
 const[id,setId]=useState('');const[order,setOrder]=useState<Order|null>(null);const[deliveries,setDeliveries]=useState<Item[]>([]);const[revisions,setRevisions]=useState<Item[]>([]);const[messages,setMessages]=useState<Message[]>([]);const[payments,setPayments]=useState<Payment[]>([]);const[rating,setRating]=useState<Rating|null>(null);const[ratingScore,setRatingScore]=useState(0);const[ratingNote,setRatingNote]=useState('');const[error,setError]=useState('');const[status,setStatus]=useState('');const[note,setNote]=useState('');const[paymentBusy,setPaymentBusy]=useState(false);const[actionBusy,setActionBusy]=useState(false);const[loading,setLoading]=useState(true);const[paymentKey]=useState(()=>crypto.randomUUID());
 useEffect(()=>{void params.then(p=>setId(p.id));},[params]);
 useEffect(()=>{if(!id)return;void(async()=>{try{let taskId=id;let response=await fetch(`/api/orders/${taskId}`);let result=await readJson<{error?:string;order?:Order}>(response);
   if(!response.ok){
     try{
       const raw=localStorage.getItem('unsloppy:v1');
       const local=raw ? JSON.parse(raw) as {projects?:Array<{id:string;title:string;description:string}>} : null;
       const brief=local?.projects?.find(project=>project.id===id);
       if(brief){
         const list=await fetch('/api/orders');
         const ordersResult=await readJson<{orders?:Order[]}>(list);
         const match=ordersResult.orders?.find(order=>order.title===brief.title&&order.description===brief.description);
         if(match){taskId=match.id;setId(taskId);response=await fetch(`/api/orders/${taskId}`);result=await readJson<{error?:string;order?:Order}>(response);}
       }
     }catch{}
   }
   if(!response.ok)throw Error(result.error||'Could not load request.');
   const [d,r,m,p,rt]=await Promise.all([fetch(`/api/orders/${taskId}/deliveries`),fetch(`/api/orders/${taskId}/revisions`),fetch(`/api/orders/${taskId}/messages`),fetch(`/api/orders/${taskId}/payment`),fetch(`/api/orders/${taskId}/rating`)]);
   setOrder(result.order??null);setDeliveries((await readJson<{deliveries?:Item[]}>(d)).deliveries??[]);setRevisions((await readJson<{revisions?:Item[]}>(r)).revisions??[]);setMessages((await readJson<{messages?:Message[]}>(m)).messages??[]);
   const pb=await readJson<{payments?:Payment[];error?:string}>(p);if(!p.ok)throw Error(pb.error||'Payment status is temporarily unavailable.');setPayments(pb.payments??[]);setRating((await readJson<{rating?:Rating|null}>(rt)).rating??null);
 }catch(e){setError(e instanceof Error?e.message:'Could not load request.');}finally{setLoading(false);}})();},[id]);
 async function startPayment(){setPaymentBusy(true);setError('');try{const r=await fetch(`/api/orders/${id}/payment`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({idempotencyKey:paymentKey})});const b=await readJson<{error?:string;checkoutUrl?:string;payment?:Payment}>(r);if(!r.ok||!b.checkoutUrl)throw Error(b.error||'Could not start payment.');window.location.assign(b.checkoutUrl);}catch(e){setError(e instanceof Error?e.message:'Could not start payment.');setPaymentBusy(false);}}
 async function sendMessage(){const text=note.trim();if(!text)return;setActionBusy(true);setError('');try{const r=await fetch(`/api/orders/${id}/messages`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({body:text})});const b=await readJson<{error?:string;message?:Message}>(r);if(!r.ok||!b.message)throw Error(b.error||'Could not send message.');setMessages(v=>[...v,b.message!]);setNote('');setStatus('Message sent.');}catch(e){setError(e instanceof Error?e.message:'Could not send message.');}finally{setActionBusy(false);}}
 async function cancelRequest(){if(!window.confirm('Cancel this request?'))return;setActionBusy(true);try{const r=await fetch(`/api/orders/${id}/cancel`,{method:'POST'});const b=await readJson<{error?:string;order?:Order}>(r);if(!r.ok||!b.order)throw Error(b.error||'Could not cancel request.');setOrder(b.order);setStatus('Request cancelled.');}catch(e){setError(e instanceof Error?e.message:'Could not cancel request.');}finally{setActionBusy(false);}}
 async function postTransition(to:string){setActionBusy(true);try{const r=await fetch(`/api/orders/${id}/transition`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({to,version:order?.version})});const b=await readJson<{error?:string;order?:Order}>(r);if(!r.ok||!b.order)throw Error(b.error||'Could not update request.');setOrder(b.order);setStatus('Request updated.');}catch(e){setError(e instanceof Error?e.message:'Could not update request.');}finally{setActionBusy(false);}}
 async function submitRating(){if(!ratingScore)return;setActionBusy(true);try{const r=await fetch(`/api/orders/${id}/rating`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({score:ratingScore,note:ratingNote})});const b=await readJson<{error?:string;rating?:Rating}>(r);if(!r.ok)throw Error(b.error||'Could not save rating.');setRating(b.rating??{score:ratingScore,note:ratingNote});setStatus('Thanks for the thoughtful review.');}catch(e){setError(e instanceof Error?e.message:'Could not save rating.');}finally{setActionBusy(false);}}
 if(loading)return <main className="container page-intro"><p>Loading request…</p></main>;
 if(!order)return <main className="container page-intro"><p className="field-error">{error||'Request not found.'}</p><Link href="/workspace">Back to space</Link></main>;
 const paid=payments.some(p=>p.status==='paid');const pending=payments.some(p=>p.status==='pending');
 return <main className="container page-intro" style={{paddingTop:60,paddingBottom:100,maxWidth:900}}><Link href="/workspace" className="eyebrow">← MY SPACE</Link><span className="tiny-label">{order.category} · ${Math.round(order.budgetCents/100)} USD · {order.status.replace('_',' ')}</span><h1>{order.title}</h1><p>{order.description}</p>{error&&<p className="field-error" role="alert">{error}</p>}{status&&<p role="status">{status}</p>}
 <section style={{marginTop:40,padding:24,border:'1px solid var(--line)',borderRadius:18}}><span className="eyebrow">PAYMENT</span><h2 style={{margin:'8px 0'}}>${Math.round(order.budgetCents/100)} USD</h2>{paid?<p>Payment complete. Your creator can continue the request.</p>:pending?<p>Payment is waiting for confirmation. Refresh after checkout.</p>:<><p>Pay securely with Stripe test checkout.</p><button className="button primary" disabled={paymentBusy||actionBusy} onClick={startPayment}>{paymentBusy?'Opening checkout…':'Pay for this task'}</button></>}{['requested','accepted'].includes(order.status)&&<button className="button outline" disabled={paymentBusy||actionBusy} onClick={cancelRequest} style={{marginTop:12}}>Cancel request{paid?' & refund':''}</button>}</section>
 <section style={{marginTop:40}}><span className="eyebrow">DELIVERIES</span>{deliveries.length?deliveries.map(d=><article className="project-row" key={d.id}><p>{d.note}</p></article>):<p>Your creator has not delivered work yet.</p>}</section>
 {order.status==='delivered'&&<section style={{marginTop:40}}><span className="eyebrow">REVIEW</span><button className="button primary" disabled={actionBusy} onClick={()=>postTransition('completed')}>Approve & complete</button></section>}
 {order.status==='completed'&&<section style={{marginTop:40}}><span className="eyebrow">FEEDBACK</span>{rating?<p>You rated this request {rating.score}/5.</p>:<><div style={{display:'flex',gap:8}}>{[1,2,3,4,5].map(score=><button key={score} type="button" className="button outline compact" onClick={()=>setRatingScore(score)} aria-label={`Rate ${score} out of 5`}>{score}★</button>)}</div><textarea className="field" rows={3} value={ratingNote} onChange={e=>setRatingNote(e.target.value)} placeholder="A short note (optional)" style={{marginTop:12}}/><button className="button primary" disabled={actionBusy||!ratingScore} onClick={submitRating} style={{marginTop:12}}>Save review</button></>}</section>}
 <section style={{marginTop:40}}><span className="eyebrow">CONVERSATION</span>{messages.map(m=><article className="project-row" key={m.id}><p>{m.body}</p></article>)}<textarea className="field" rows={3} value={note} onChange={e=>setNote(e.target.value)} placeholder="Write a message…"/><button className="button outline" style={{marginTop:12}} disabled={actionBusy||!note.trim()} onClick={sendMessage}>{actionBusy?'Sending…':'Send message'}</button></section>
 </main>;
}
