'use client';
import {useEffect,useRef,useState} from 'react';
import {Minus,Plus} from 'lucide-react';

/* ══ Rolling counter ══════════════════════════════════════
   A number between a minus and a plus. Every digit is a strip
   of 0–9 behind a window, and changing the number rolls the
   strips to their new digits like an odometer.

   ── EACH COLUMN COUNTS, IT DOES NOT SHOW ───────────────
   A column's target is the whole count at its place, so 9 → 10
   rolls forward instead of back through eight digits.

   ── ONE SPRING PER COLUMN, AND THEY GO IN TURN ─────────
   A change reaches the ones first and each column to the left
   a little later, so a carry ripples through the number.

   ── THREE WAYS TO CHANGE IT ────────────────────────────
   Press, hold, or drag the number. A quick drag coasts after
   release. */
const springOf=(tune:number)=>({k:.08+(tune/100)*.16,d:.62+(tune/100)*.2});
const stillness=()=>typeof window!=='undefined'&&!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const PLACES=5,MAX=10**PLACES-1,CELL=46,PX=12,PAD=5,BTN=CELL,H=BTN+PAD*2;
const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v));
type Col={pos:number;vel:number;target:number;due:number[];next:number[]};
export function RollingCounter({value,onChange,bounce=45,stagger=45,blur=50,corner=16}: {value:number;onChange:(value:number)=>void;bounce?:number;stagger?:number;blur?:number;corner?:number}){
 const still=stillness(),strips=useRef<(HTMLSpanElement|null)[]>([]),cols=useRef<Col[]>(Array.from({length:PLACES},(_,p)=>{const n=Math.floor(value/10**p);return{pos:n,vel:0,target:n,due:[],next:[]}})),raf=useRef(0),val=useRef(value),knobs=useRef({bounce,stagger,blur});knobs.current={bounce,stagger,blur};
 const paint=()=>cols.current.forEach((c,p)=>{const el=strips.current[p];if(!el)return;const m=((c.pos%10)+10)%10,smear=Math.min(3,Math.abs(c.vel)*2.4)*(knobs.current.blur/50);el.style.transform=`translateY(${-m*CELL}px)`;el.style.filter=smear>.15?`blur(${smear.toFixed(2)}px)`:'';});
 const run=()=>{if(raf.current)return;let prev=0;const tick=(t:number)=>{const dt=prev?clamp((t-prev)/16.67,0,2.5):1;prev=t;const{k,d}=springOf(knobs.current.bounce),now=performance.now();let busy=false;for(const c of cols.current){while(c.due.length&&c.due[0]<=now){c.due.shift();c.target=c.next.shift()!;}if(c.due.length)busy=true;const gap=c.target-c.pos;if(Math.abs(gap)>24)c.pos+=Math.round((gap-Math.sign(gap)*24)/10)*10;c.vel+=(c.target-c.pos)*k*dt;c.vel*=Math.pow(d,dt);c.pos+=c.vel*dt;if(Math.abs(c.target-c.pos)<.004&&Math.abs(c.vel)<.004){c.pos=c.target;c.vel=0}else busy=true;}paint();raf.current=busy?requestAnimationFrame(tick):0;};raf.current=requestAnimationFrame(tick);};
 useEffect(()=>{const v=clamp(value,0,MAX);val.current=v;cols.current.forEach((c,p)=>{c.pos=c.target=Math.floor(v/10**p);c.vel=0;c.due=[];c.next=[];});paint();},[]);
 useEffect(()=>{paint();},[blur]);useEffect(()=>()=>{cancelAnimationFrame(raf.current);},[]);
 const bump=(n:number)=>{const v=clamp(val.current+n,0,MAX);if(v===val.current)return;val.current=v;onChange(v);const now=performance.now();cols.current.forEach((c,p)=>{const to=Math.floor(v/10**p);if(still){c.pos=c.target=to;c.vel=0;c.due=[];c.next=[];}else{c.due.push(now+p*knobs.current.stagger);c.next.push(to);}});if(still)paint();else run();};
 const hold=useRef({t:0,since:0}),release=()=>{clearTimeout(hold.current.t);hold.current.t=0;};useEffect(()=>release,[]);const press=(dir:1|-1)=>{release();bump(dir);hold.current.since=performance.now();const repeat=()=>{const held=performance.now()-hold.current.since;bump(dir*(held>1500?10:1));hold.current.t=window.setTimeout(repeat,held>900?55:90);};hold.current.t=window.setTimeout(repeat,380);};
 const drag=useRef<{y:number;acc:number;v:number;t:number}|null>(null),fling=useRef(0);useEffect(()=>()=>cancelAnimationFrame(fling.current),[]);const steps=(acc:number)=>{const n=acc>0?Math.floor(acc/PX):Math.ceil(acc/PX);if(n)bump(n);return acc-n*PX;};
 const onDown=(e:React.PointerEvent)=>{cancelAnimationFrame(fling.current);try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}drag.current={y:e.clientY,acc:0,v:0,t:performance.now()};};const onMove=(e:React.PointerEvent)=>{const g=drag.current;if(!g)return;const now=performance.now(),dy=g.y-e.clientY;g.y=e.clientY;const dt=Math.max(1,now-g.t);g.t=now;g.v=g.v*.6+(dy/dt)*.4;g.acc=steps(g.acc+dy);};const onUp=(e:React.PointerEvent)=>{const g=drag.current;drag.current=null;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}if(!g||still)return;let v=performance.now()-g.t>90?0:g.v*16.67;if(Math.abs(v)<2)return;let acc=g.acc;const coast=()=>{acc=steps(acc+v);v*=.94;if(Math.abs(v)>.4)fling.current=requestAnimationFrame(coast);};fling.current=requestAnimationFrame(coast);};
 const shown=Math.max(1,String(val.current).length),r=clamp(corner,0,H/2),inner=Math.max(0,r-PAD);
 return <div className="rct" style={{'--rct-r':`${r}px`,'--rct-in':`${inner}px`,'--rct-cell':`${CELL}px`} as React.CSSProperties}><button type="button" className="rct-btn" aria-label="Decrease budget" onPointerDown={()=>press(-1)} onPointerUp={release} onPointerLeave={release} onPointerCancel={release} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();bump(-1)}}}><Minus size={16} strokeWidth={2.2}/></button><div className="rct-num" role="spinbutton" aria-valuenow={val.current} aria-valuemin={0} aria-valuemax={MAX} aria-label="Budget in US dollars. Drag up or down to change." tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowUp'){e.preventDefault();bump(1)}if(e.key==='ArrowDown'){e.preventDefault();bump(-1)}}} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}><span className="rct-dollar">$</span>{Array.from({length:PLACES},(_,i)=>{const p=PLACES-1-i;return <span key={p} className="rct-pair"><span className="rct-col" data-on={p<shown||undefined}><span className="rct-strip" ref={el=>{strips.current[p]=el;}}>{[0,1,2,3,4,5,6,7,8,9,0].map((d,j)=><span key={j}>{d}</span>)}</span></span>{p===3&&<span className="rct-sep" data-on={shown>3||undefined}>,</span>}</span>;})}<span className="rct-unit">USD</span></div><button type="button" className="rct-btn" aria-label="Increase budget" onPointerDown={()=>press(1)} onPointerUp={release} onPointerLeave={release} onPointerCancel={release} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();bump(1)}}}><Plus size={16} strokeWidth={2.2}/></button></div>;
}
