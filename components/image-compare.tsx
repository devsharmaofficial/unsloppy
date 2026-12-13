'use client';
import {useEffect,useRef,useState} from 'react';
import {Volume2,VolumeX,Pause,Play} from 'lucide-react';
import './image-compare.css';

const clamp=(n:number)=>Math.min(1,Math.max(0,n));

export default function ImageCompare({beforeSrc='/images/ai-generic.png',afterSrc='/images/human-touch.png',beforeAlt='A generic AI generated creative mark',afterAlt='A creative mark with a real human touch',beforeLabel='AI generic',afterLabel='Real human touch'}:{beforeSrc?:string;afterSrc?:string;beforeAlt?:string;afterAlt?:string;beforeLabel?:string;afterLabel?:string}){
  const video=beforeSrc.endsWith('.mp4')||afterSrc.endsWith('.mp4');
  const box=useRef<HTMLDivElement>(null);
  const position=useRef(.5),target=useRef<number|null>(null),ends=useRef({x:.5,v:0}),frame=useRef(0),drag=useRef<{last:number,time:number,velocity:number}|null>(null);
  const [view,setView]=useState({p:.5,bend:0,width:540,height:720});
  const [held,setHeld]=useState(false);
  const [beforeSound,setBeforeSound]=useState(false);
  const [afterSound,setAfterSound]=useState(false);
  const [paused,setPaused]=useState(true);
  useEffect(()=>{const el=box.current;if(!el)return;const observer=new ResizeObserver(()=>setView(v=>({...v,width:el.clientWidth,height:el.clientHeight})));observer.observe(el);return()=>{observer.disconnect();cancelAnimationFrame(frame.current);frame.current=0;};},[]);
  useEffect(()=>{if(!video)return;const el=box.current;if(!el)return;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');const stop=()=>el.querySelectorAll('video').forEach(clip=>clip.pause());const observer=new IntersectionObserver(([entry])=>{el.querySelectorAll('video').forEach(clip=>{if(entry.isIntersecting&&!paused)void clip.play().catch(()=>{});else clip.pause();});}, {threshold:.15});observer.observe(el);reduced.addEventListener('change',stop);return()=>{observer.disconnect();reduced.removeEventListener('change',stop);stop();};},[video,paused]);
  function loop(){if(frame.current)return;let previous=performance.now();const tick=(time:number)=>{const dt=Math.min(.033,(time-previous)/1000);previous=time;if(target.current!==null){position.current+=(target.current-position.current)*(1-Math.pow(.0004,dt));if(Math.abs(target.current-position.current)<.0005){position.current=target.current;target.current=null;}}const end=ends.current;end.v+=((position.current-end.x)*620-end.v*44)*dt;end.x+=end.v*dt;const width=box.current?.clientWidth??540;setView(v=>({...v,p:position.current,bend:Math.max(-9,Math.min(9,(position.current-end.x)*width*.5))}));if(target.current===null&&Math.abs(position.current-end.x)<.0006&&Math.abs(end.v)<.002){end.x=position.current;end.v=0;setView(v=>({...v,bend:0}));frame.current=0;return;}frame.current=requestAnimationFrame(tick);};frame.current=requestAnimationFrame(tick);}
  function glide(n:number){if(matchMedia("(prefers-reduced-motion: reduce)").matches){place(n);return;}target.current=clamp(n);loop();}
  function place(n:number){target.current=null;position.current=clamp(n);setView(v=>({...v,p:position.current}));loop();}
  function at(x:number){const r=box.current!.getBoundingClientRect();return clamp((x-r.left)/r.width);}
  const {p,bend,width:w,height:h}=view,x=p*w,top=x-bend,control=x+bend;
  const curve=`M ${top} 0 Q ${control} ${h/2} ${top} ${h}`;
  const cut=`path("M 0 0 L ${top} 0 Q ${control} ${h/2} ${top} ${h} L 0 ${h} Z")`;
  const media=(src:string,alt:string,side:string)=>video?<video className={`image-compare-photo image-compare-${side}-photo`} src={src} aria-label={alt} loop muted={side==='ai'?!beforeSound:!afterSound} playsInline preload="metadata"/>:<img className={`image-compare-photo image-compare-${side}-photo`} src={src} alt={alt} draggable={false}/>;
  return <div ref={box} className="image-compare" role="slider" tabIndex={0} aria-label={`Compare ${video?'video clips':'images'}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p*100)} data-held={held||undefined}
    onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId);const n=at(e.clientX);drag.current={last:n,time:performance.now(),velocity:0};setHeld(true);glide(n);}}
    onPointerMove={e=>{if(!e.isPrimary||!drag.current)return;const n=at(e.clientX),now=performance.now();drag.current.velocity=(n-drag.current.last)/Math.max(1,now-drag.current.time);drag.current.last=n;drag.current.time=now;place(n);}}
    onPointerUp={e=>{if(!e.isPrimary)return;const d=drag.current;drag.current=null;setHeld(false);if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);if(d&&Math.abs(d.velocity)>.0025)glide(d.velocity>0?1:0);}}
    onPointerCancel={()=>{drag.current=null;setHeld(false);}}
    onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='Home'||e.key==='End'){e.preventDefault();place(e.key==='Home'?0:1);return;}if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();place((target.current??position.current)+(e.key==='ArrowRight'?.1:-.1));}}}>
    {media(afterSrc,afterAlt,'after')}
    <div className="image-compare-before" style={{clipPath:cut}}>{media(beforeSrc,beforeAlt,'ai')}</div>
    <span className="image-compare-tag" data-off={p<.3||undefined}>{beforeLabel}</span><span className="image-compare-tag image-compare-tag-right" data-off={p>.7||undefined}>{afterLabel}</span>
    {video&&<><button className="image-compare-sound image-compare-sound-left" type="button" aria-label={beforeSound?'Mute AI generated video':'Unmute AI generated video'} aria-pressed={beforeSound} onPointerDown={e=>e.stopPropagation()} onClick={()=>{setBeforeSound(v=>!v);setAfterSound(false)}}>{beforeSound?<Volume2 size={18}/>:<VolumeX size={18}/>}</button><button className="image-compare-sound image-compare-sound-right" type="button" aria-label={afterSound?'Mute human edited video':'Unmute human edited video'} aria-pressed={afterSound} onPointerDown={e=>e.stopPropagation()} onClick={()=>{setAfterSound(v=>!v);setBeforeSound(false)}}>{afterSound?<Volume2 size={18}/>:<VolumeX size={18}/>}</button></>}
    {video&&<button type="button" className="compare-playback" aria-label={paused?'Play comparison videos':'Pause comparison videos'} onPointerDown={e=>e.stopPropagation()} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>}
    <svg className="image-compare-line" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true"><path d={curve}/></svg>
    <span className="image-compare-grip" style={{left:Math.max(24,Math.min(w-24,x))}}><span className="image-compare-knob" aria-hidden="true">‹ ›</span></span>
  </div>;
}
