'use client';
import Link from './native-link';
import {useEffect,useRef,useState} from 'react';
import {useReducedMotion} from 'motion/react';
import {ArrowDown,ArrowUpRight,Pause,Play} from 'lucide-react';

/** A full-height video hero that leaves the viewport with normal page scrolling. */
export default function CinemaHero(){
  const section=useRef<HTMLElement>(null);
  const video=useRef<HTMLVideoElement>(null);
  const reduce=useReducedMotion();
  const [paused,setPaused]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [failed,setFailed]=useState(false);
  function toggleVideo(){
    if(playing){setPaused(true);video.current?.pause();}
    else{setPaused(false);void video.current?.play().catch(()=>setPlaying(false));}
  }
  useEffect(()=>{
    const el=video.current;if(!el)return;
    const update=()=>{
      const rect=section.current?.getBoundingClientRect();
      const visible=!!rect&&rect.bottom>0&&rect.top<innerHeight;
      if(paused||reduce||document.hidden||!visible)el.pause();
      else void el.play().catch(()=>setPlaying(false));
    };
    const observer=new IntersectionObserver(update,{threshold:0});
    if(section.current)observer.observe(section.current);
    document.addEventListener('visibilitychange',update);update();
    return()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);};
  },[paused,reduce]);
  return <section ref={section} className="cinema-scroll" aria-label="A human touch, in motion">
    <div className="cinema-stage">
      <div className="cinema-underlay" aria-hidden="true"/>
      <div className="cinema-frame">
        <video ref={video} className="cinema-film" autoPlay muted loop playsInline preload="auto" poster="/video/companion-hype-poster.jpg" aria-hidden="true" onCanPlay={()=>{if(!paused&&!reduce&&!document.hidden)void video.current?.play().catch(()=>setPlaying(false));}} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)}>
          <source src="/video/companion-hype-1080p.mp4" type="video/mp4"/>
        </video>
        <div className="cinema-shade"/>
        <div className="cinema-copy">
          <span className="cinema-eyebrow"><span/> SMALL CREATIVE TASKS, MADE WITH TASTE</span>
          <h1>Your idea.<br/><em>Made yours.</em></h1>
          <p>Bring a rough post, photo, logo, or video. Find a human creative who gets the feeling.</p>
          <div className="cinema-actions"><Link href="/start" className="button cream large">Start a small task <ArrowUpRight size={19} aria-hidden="true"/></Link><Link href="/explore" className="cinema-secondary">See creative styles <ArrowUpRight size={17} aria-hidden="true"/></Link></div>
        </div>
        <div className="cinema-bottom"><a href="#your-things" className="cinema-scroll-link"><ArrowDown size={19} aria-hidden="true"/><span>EXPLORE THE POSSIBILITIES</span></a><span className="cinema-film-label">UNSLOPPY · MADE WITH CARE</span><button type="button" className="cinema-pause" onClick={toggleVideo} aria-label={playing?'Pause background video':'Play background video'} disabled={!!reduce||failed}>{playing?<Pause size={16} aria-hidden="true"/>:<Play size={16} aria-hidden="true"/>}</button></div>
      </div>
    </div>
  </section>;
}
