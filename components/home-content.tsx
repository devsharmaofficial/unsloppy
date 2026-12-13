import Link from './native-link';
import HeroStudio from './hero-studio';
import { ArrowUpRight, ArrowRight, PenLine, ImageIcon, Shapes, Film } from 'lucide-react';
import HomeComparisons from './home-comparisons';
import BrandReveal from './brand-reveal';
import './marketing.css';
import './hero-studio.css';

const tasks = [
  { id: 'writing', name: 'Writing', text: 'A post that sounds like you.', icon: PenLine },
  { id: 'photo', name: 'Photos', text: 'The details that make a photo.', icon: ImageIcon },
  { id: 'design', name: 'Design', text: 'An idea with its own identity.', icon: Shapes },
  { id: 'video', name: 'Video', text: 'A cut worth watching.', icon: Film },
];

export default function HomeContent() {
  return <main id="main" className="marketing-page">
    <BrandReveal />
    <section className="studio-hero container" data-enter>
      <div className="studio-hero-copy">
        <span className="release-label">A little idea. A human touch.</span>
        <h1>Creative work.<br /><span>Made human.</span></h1>
        <p>Whatever you’re making, find a person who gets it.<br />Bring your idea. Make it yours.</p>
        <div className="studio-actions"><Link href="/join" className="button primary large">Join as a creator <ArrowUpRight size={18} /></Link><Link href="/how-it-works" className="text-link">How it works <ArrowRight size={16} /></Link></div>
        <p className="studio-hero-note">Creator early access. One email to get started.</p>
      </div>
      <HeroStudio />
    </section>
    <section className="studio-services container" aria-labelledby="services-heading"><div className="studio-section-head"><h2 id="services-heading">Your idea.<br /><span>Whatever its shape.</span></h2><p>Writing, music, code, illustration, and beyond. These are just a few places to start.</p></div><div className="studio-service-grid">{tasks.map(({ id, name, text, icon: Icon }) => <Link href={'/start?category=' + id} key={id} className="studio-service"><Icon size={24} strokeWidth={1.4} /><h3>{name}</h3><p>{text}</p><ArrowUpRight size={18} className="service-arrow" /></Link>)}</div><Link href="/join" className="text-link studio-other">Make something else? You belong here too. <ArrowRight size={16} /></Link></section>
    <HomeComparisons />
    <section className="studio-process container"><div className="studio-section-head"><h2>A clear path<br /><span>from idea to done.</span></h2><Link href="/how-it-works" className="text-link">See how it works <ArrowRight size={16} /></Link></div><ol>{[['Share your idea', 'Say what you need and add a reference.'], ['Choose your creative', 'Find a style you like. Agree on the details.'], ['Make it yours', 'Review the work and share your feedback.']].map(([title, text], i) => <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
    <section className="studio-invite"><div className="container"><span className="release-label">For the people who make things</span><h2>A new home<br />for your craft.</h2><p>Whatever your craft, we’d love to meet you.</p><Link href="/join" className="button primary large">Join the waitlist <ArrowUpRight size={18} /></Link></div></section>
  </main>;
}
