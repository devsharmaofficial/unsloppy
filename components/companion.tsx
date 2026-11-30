'use client';
import {useState} from 'react';
import Link from './native-link';
import {X,Volume2,VolumeX} from 'lucide-react';
export function CompanionFace({mood='happy'}:{mood?:string}) {
 return <svg className={`buddy-face mood-${mood}`} viewBox="0 0 512 512" aria-hidden="true">
  <ellipse cx="256" cy="424" rx="83" ry="10" fill="#D2AD79" opacity=".35"/>
  <g className="buddy-flower" transform="rotate(-7 256 242)">
   <g fill="#BD3C2B" transform="translate(0 13)">
    <ellipse cx="256" cy="153" rx="56" ry="83"/><ellipse cx="340" cy="213" rx="56" ry="83" transform="rotate(72 340 213)"/><ellipse cx="308" cy="313" rx="56" ry="83" transform="rotate(144 308 313)"/><ellipse cx="204" cy="313" rx="56" ry="83" transform="rotate(216 204 313)"/><ellipse cx="172" cy="213" rx="56" ry="83" transform="rotate(288 172 213)"/><circle cx="256" cy="240" r="76"/>
   </g>
   <g fill="#E54832">
    <ellipse cx="256" cy="153" rx="56" ry="83"/><ellipse cx="340" cy="213" rx="56" ry="83" transform="rotate(72 340 213)"/><ellipse cx="308" cy="313" rx="56" ry="83" transform="rotate(144 308 313)"/><ellipse cx="204" cy="313" rx="56" ry="83" transform="rotate(216 204 313)"/><ellipse cx="172" cy="213" rx="56" ry="83" transform="rotate(288 172 213)"/><circle cx="256" cy="240" r="76"/>
   </g>
   <g className="buddy-expression" fill="#472E28">
    <ellipse cx="225" cy="230" rx="7" ry={mood==='thinking'?6:11}/><ellipse cx="287" cy="230" rx="7" ry={mood==='celebrate'?5:11}/>
    {mood==='thinking'?<ellipse cx="256" cy="279" rx="10" ry="7"/>:<path d="M221 267C237 276 275 276 291 267C287 297 273 310 256 310C239 310 225 297 221 267Z"/>}
   </g>
   <g fill="#FF9C79"><ellipse cx="198" cy="269" rx="15" ry="8"/><ellipse cx="314" cy="269" rx="15" ry="8"/></g>
  </g>
 </svg>
}
const answers=[{q:'Help me start',a:'Start with one small thing. Choose words, photos, design, or video. Rough notes are enough.',href:'/start',label:'Start my brief'},{q:'Find my person',a:'Explore the sample creatives by craft and style. Save the people whose work feels like you.',href:'/explore',label:'Meet the creatives'},{q:'Where is my work?',a:'Your briefs live in My space on this device. This preview does not send work to creators or take payments.',href:'/workspace',label:'Open my space'}];
export function CompanionHelper(){const [open,setOpen]=useState(false);const [sound,setSound]=useState(false);const [choice,setChoice]=useState(-1);const [thinking,setThinking]=useState(false);
function chime(){if(!sound)return;const ctx=new AudioContext();const osc=ctx.createOscillator();const gain=ctx.createGain();osc.connect(gain);gain.connect(ctx.destination);osc.frequency.setValueAtTime(520,ctx.currentTime);osc.frequency.exponentialRampToValueAtTime(780,ctx.currentTime+.12);gain.gain.setValueAtTime(.035,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.24);osc.start();osc.stop(ctx.currentTime+.25);osc.onended=()=>{void ctx.close();};}
return <aside className="buddy-widget" aria-label="Unsloppy companion">{open&&<section className="buddy-panel" aria-label="Companion help"><header><strong>A little help?</strong><button aria-label={sound?'Mute sounds':'Enable sounds'} onClick={()=>setSound(!sound)}>{sound?<Volume2 size={19}/>:<VolumeX size={19}/>}</button><button aria-label="Close companion" onClick={()=>setOpen(false)}><X size={20}/></button></header><CompanionFace mood={thinking?'thinking':choice>=0?'celebrate':'happy'}/><p aria-live="polite">{thinking?'Let’s see…':choice<0?'Hi, I’m your little Unsloppy guide. What are you making today?':answers[choice].a}</p><div className="buddy-options">{answers.map((a,i)=><button key={a.q} onClick={()=>{chime();setChoice(i);setThinking(true);setTimeout(()=>setThinking(false),350);}}>{a.q}</button>)}</div>{choice>=0&&!thinking&&<Link className="button primary full" href={answers[choice].href} onClick={()=>setOpen(false)}>{answers[choice].label}</Link>}<small>Quick guide · prepared answers · sound {sound?'on':'off'}</small></section>}<button className="buddy-launch" aria-label={open?'Close companion':'Ask the Unsloppy companion'} aria-expanded={open} onClick={()=>{setOpen(!open);chime();}}><CompanionFace mood={open?'celebrate':'happy'}/></button></aside>}
