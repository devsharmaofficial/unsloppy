'use client';
import {createContext,useContext,useState,useEffect,type ReactNode} from 'react';
import {z} from 'zod';
import {emptyBrief,type Brief,type Project} from '@/lib/marketplace';
const attachment=z.object({id:z.string(),name:z.string(),size:z.number(),type:z.string()});
const briefSchema=z.object({category:z.enum(['','writing','photo','design','video']),title:z.string(),description:z.string(),vibe:z.string(),creatorId:z.string(),budget:z.string(),attachments:z.array(attachment)});
const schema=z.object({version:z.literal(1),saved:z.array(z.string()),draft:briefSchema,projects:z.array(briefSchema.extend({id:z.string(),createdAt:z.string(),status:z.enum(['Draft','Ready','Archived']),notes:z.array(z.object({id:z.string(),text:z.string(),at:z.string()}))})),creatorDraft:z.record(z.string()).default({})});
type Data=z.infer<typeof schema>;
const initial:Data={version:1,saved:[],draft:emptyBrief,projects:[],creatorDraft:{}};
type Store={data:Data;ready:boolean;error:string;toggleSaved:(id:string)=>void;setDraft:(b:Brief)=>void;createProject:(b:Brief)=>string|null;updateProject:(id:string,changes:Partial<Project>)=>void;saveCreator:(d:Record<string,string>)=>void;toast:(s:string)=>void};
const Context=createContext<Store|null>(null);
export function StoreProvider({children}:{children:ReactNode}){const [data,setData]=useState<Data>(initial);const [ready,setReady]=useState(false);const [error,setError]=useState('');const [notice,setNotice]=useState('');
useEffect(()=>{try{const raw=localStorage.getItem('unsloppy:v1');if(raw){const result=schema.safeParse(JSON.parse(raw));if(result.success)setData(result.data);else setError('Saved data could not be read. You can still explore the site.');}}catch{setError('Browser storage is unavailable. Changes may not be saved.');}setReady(true);},[]);
useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(''),3500);return()=>clearTimeout(t);},[notice]);
function commit(next:Data){try{localStorage.setItem('unsloppy:v1',JSON.stringify(next));setData(next);setError('');return true;}catch{setError('Could not save. Your browser storage may be full or disabled.');return false;}}
return <Context.Provider value={{data,ready,error,toast:setNotice,toggleSaved:(id)=>{const adding=!data.saved.includes(id);if(commit({...data,saved:adding?[...data.saved,id]:data.saved.filter(v=>v!==id)}))setNotice(adding?'Creator saved to your collection.':'Creator removed from your collection.');},setDraft:draft=>commit({...data,draft}),createProject:brief=>{const id=crypto.randomUUID();const p:Project={...brief,id,createdAt:new Date().toISOString(),status:'Draft',notes:[]};return commit({...data,projects:[p,...data.projects],draft:emptyBrief})?id:null;},updateProject:(id,changes)=>commit({...data,projects:data.projects.map(p=>p.id===id?{...p,...changes}:p)}),saveCreator:creatorDraft=>{if(commit({...data,creatorDraft}))setNotice('Your creator profile is saved on this device.');}}}>
{children}{error&&<div className="storage-warning" role="alert">{error}</div>}<div className={`toast ${notice?'visible':''}`} role="status" aria-live="polite">{notice}</div></Context.Provider>;
}
export function useStore(){const value=useContext(Context);if(!value)throw new Error('StoreProvider required');return value;}
