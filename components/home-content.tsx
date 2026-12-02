'use client';
import Link from './native-link';
import {motion,useReducedMotion} from 'motion/react';
import {MousePointer2,Smile,MessageCircle,HandHeart,Plus} from 'lucide-react';
import CinemaHero from './cinema-hero';
import CompanionFilm from './companion-film';
import '@/app/companion-film.css';
import {CategoryIcon,CreatorCard,Mark} from './ui-kit';
import {categories,creators} from '@/lib/marketplace';

const homeFaqs=[
  {
    q:'What is Unsloppy?',
    a:'Unsloppy is a creative marketplace concept built for small, personal creative tasks—rewriting a post or bio so it sounds like you, color grading a photo naturally, refining an icon or logo, or giving a short video the right cut and soundtrack.'
  },
  {
    q:'What kind of tasks can I bring?',
    a:'You can start a brief across four core crafts: Words (posts, bios, and personal writing), Photos (natural retouching and film-inspired color grading), Design (icons, story layouts, and light visual identities), and Video (short clips up to 30 seconds, pacing, and sound).'
  },
  {
    q:'Can I bring an AI draft or rough notes?',
    a:'Yes. Rough voice notes, half-finished projects, or an AI-generated draft you want reshaped by a human editor are all welcome. Your brief lets you explain what matters, choose a vibe, and attach local reference files.'
  },
  {
    q:'What does the product preview include right now?',
    a:'In this preview, you can browse sample creator profiles, compare styles and illustrative USD task pricing, save favorites, build and export creative briefs locally in your browser, and draft a creator profile. Live hiring and payments are not active yet.'
  }
];

export default function HomeContent(){
  const reduce=useReducedMotion();
  return <main id="main" className="cinema-home">
    <CinemaHero/>
    <CompanionFilm/>
    <section id="your-things" className="section task-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">START WITH YOUR THING</span>
            <h2>Small task.<br/>Great possibilities.</h2>
          </div>
          <p>You don’t need a perfect brief.<br/>Just bring what you’ve got.</p>
        </div>
        <div className="task-grid">
          {categories.map(c=>
            <Link href={`/start?category=${c.id}`} key={c.id} className={`task-card ${c.color}`}>
              <div className="task-art" aria-hidden="true">
                {c.id==='writing'?
                  <div className="paper-stack"><span>dear internet,</span><i/><i/><i/><b>let’s try that again.</b></div>
                :c.id==='photo'?
                  <div className="mini-photo"><img src="/images/lake.jpg" alt="" loading="lazy" decoding="async" width="220" height="160"/><span>better days</span></div>
                :c.id==='design'?
                  <div className="design-cubes"><span>u.</span><Mark/></div>
                :
                  <div className="video-play"><span><PlayIcon/></span><div className="mini-timeline">{[1,2,3,4,5].map(n=><i key={n}/>)}</div></div>
                }
              </div>
              <div className="task-card-copy">
                <span className="task-label"><CategoryIcon kind={c.id} size={17}/>{c.name}</span>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>

    <section className="section people-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR KIND OF CREATIVE</span>
            <h2>Good taste.<br/>Different flavors.</h2>
          </div>
          <div>
            <p>See the work. Find your style.</p>
            <Link className="text-link" href="/explore">Meet the creatives</Link>
          </div>
        </div>
        <p className="sample-note">A look at the experience: these are sample creator profiles and prices.</p>
        <div className="creator-grid home-creators">{creators.slice(0,3).map(c=><CreatorCard key={c.id} creator={c}/>)}</div>
      </div>
    </section>

    <section className="process-section section">
      <div className="container process-grid">
        <div>
          <span className="eyebrow">LESS EXPLAINING. MORE MAKING.</span>
          <h2>From “almost”<br/>to <em>“that’s it.”</em></h2>
          <p>A few small steps.<br/>Something you’re happy to put your name on.</p>
          <Link href="/how-it-works" className="button dark">See how it works</Link>
        </div>
        <ol className="process-list">
          <li>
            <span className="process-icon yellow" aria-hidden="true"><MessageCircle/></span>
            <div>
              <h3>Bring your thing</h3>
              <p>A rough thought, a draft, or a file. Messy is welcome.</p>
            </div>
          </li>
          <li>
            <span className="process-icon blue" aria-hidden="true"><MousePointer2/></span>
            <div>
              <h3>Find your person</h3>
              <p>Choose the style that feels like you.</p>
            </div>
          </li>
          <li>
            <span className="process-icon pink" aria-hidden="true"><HandHeart/></span>
            <div>
              <h3>Make it yours</h3>
              <p>Share feedback. Get the little details right.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section className="section home-clarity" aria-labelledby="home-clarity-title">
      <div className="container home-clarity-grid">
        <div>
          <span className="eyebrow">WHAT UNSLOPPY IS</span>
          <h2 id="home-clarity-title">Built for small tasks<br/>that still deserve care.</h2>
          <p>
            Most creative platforms are built for massive agency projects or generic templates. Unsloppy focuses on everyday creative work—a sharper bio, a warmer photograph, a considered icon, or a 30-second video edit—shaped around your own voice.
          </p>
          <div className="home-clarity-links">
            <Link href="/help" className="text-link">Read all questions &amp; our promise</Link>
            <Link href="/join" className="text-link">Explore creator profiles</Link>
          </div>
        </div>
        <div className="faq-list">
          {homeFaqs.map(item=>(
            <details key={item.q}>
              <summary>{item.q}<Plus size={18} aria-hidden="true"/></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    <section className="manifesto-section">
      <div className="container">
        <Smile size={40} strokeWidth={1.5} aria-hidden="true"/>
        <p>For the things that need</p>
        <h2 data-moment="letters-assemble" aria-label="a human touch.">{'a human touch.'.split(' ').map((word,i)=><motion.span key={word} initial={reduce?false:{opacity:.4,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.7}} transition={{duration:.5,delay:i*.08}}>{word} </motion.span>)}</h2>
        <Link href="/start" className="button cream large">Start your little thing</Link>
      </div>
    </section>
  </main>;
}

function PlayIcon(){return <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m8 4 12 8-12 8z"/></svg>;}
