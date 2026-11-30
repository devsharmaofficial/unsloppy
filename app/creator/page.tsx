'use client';
import {useEffect,useState} from 'react';
import Link from '@/components/native-link';

type Task={id:string;title:string;description:string;category:string;budgetCents:number;status:string;creatorId:string|null};
export default function CreatorPage(){
  const [tasks,setTasks]=useState<Task[]>([]);const [error,setError]=useState('');const [loading,setLoading]=useState(true);
  async function load(){try{const r=await fetch('/api/creator/tasks');const b=await r.json() as {error?:string;tasks?:Task[]};if(!r.ok)throw new Error(b.error);setTasks(b.tasks??[]);}catch(e){setError(e instanceof Error?e.message:'Could not load tasks.');}finally{setLoading(false);}}
  useEffect(()=>{load();},[]);
  async function claim(orderId:string){setError('');const r=await fetch('/api/creator/tasks',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({orderId})});const b=await r.json() as {error?:string;order?:Task};if(!r.ok){setError(b.error??'Could not accept this task.');return;}if(b.order)setTasks(v=>v.map(t=>t.id===orderId?b.order!:t));}
  return <main id="main" className="container page-intro" style={{paddingTop:60,paddingBottom:100}}><span className="eyebrow">YOUR CREATIVE DESK</span><h1>Tasks that<br/><em>fit your eye.</em></h1><p>Review a brief, accept the right one, and keep the work human.</p>{error&&<p className="field-error" role="alert">{error}</p>}{loading?<p>Looking for good fits…</p>:tasks.length?<div className="project-list" style={{marginTop:35}}>{tasks.map(t=><article className="project-row" key={t.id}><div><span className="tiny-label">{t.category} · ${Math.round(t.budgetCents/100)} USD</span><h3>{t.title}</h3><p>{t.description}</p></div>{t.creatorId?<Link className="button outline compact" href={`/creator/tasks/${t.id}`}>Open task</Link>:<button className="button primary compact" onClick={()=>claim(t.id)}>Accept task</button>}</article>)}</div>:<p style={{marginTop:35}}>No open tasks yet. New briefs will appear here.</p>}</main>;
}
