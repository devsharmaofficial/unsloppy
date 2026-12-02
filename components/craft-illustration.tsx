import {CompanionFace} from './companion';
import {Mark} from './ui-kit';

/** Lightweight material studies: no canvas or downloaded illustration dependency. */
export function CraftIllustration({kind}:{kind:string}) {
  return <div className={`craft-object craft-${kind}`} aria-hidden="true">
    {kind==='writing'?<><div className="craft-paper"><span>dear world,</span><i/><i/><i/><b>hello, you.</b></div><div className="craft-pencil"/></>:
    kind==='photo'?<><div className="craft-polaroid"><img src="/images/lake.jpg" alt="" loading="lazy" decoding="async" width="180" height="120"/><i/></div><span className="craft-sun"/></>:
    kind==='design'?<><div className="craft-tile">u.</div><div className="craft-flower"><Mark/></div><span className="craft-swatch"/></>:
    <><div className="craft-film"><span>▶</span><div><i/><i/><i/><i/></div></div><div className="craft-sound"><i/><i/><i/><i/><i/></div></>}
  </div>;
}

export function BriefCompanion({step,selected}:{step:number;selected:boolean}) {
  const messages=['Little task. Big potential.','Messy notes? My favorite.','Now it’s feeling like you.','Find someone who gets it.','Look at that. You made a brief.'];
  return <div className={`brief-companion ${selected?'companion-happy':''}`}>
    <div className="companion-aura"/>
    <div className="companion-body" key={`${step}-${selected}`}><CompanionFace mood={step===4?'celebrate':step===1?'thinking':step===0&&selected?'celebrate':'happy'}/></div>
    <div className="companion-shadow"/>
    <p className="companion-bubble" aria-live="polite">{step===0&&selected?'Nice choice. Let’s make it yours.':messages[step]}</p>
  </div>;
}
