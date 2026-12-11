import Link from './native-link';
import Image from 'next/image';
import { ArrowUpRight, ArrowRight, PenLine, ImageIcon, Shapes, Film } from 'lucide-react';
import HomeComparisons from './home-comparisons';
import BrandReveal from './brand-reveal';
import './marketing.css';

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
        <span className="release-label"><span /> Creator early access</span>
        <h1>Creative work.<br /><span>Made human.</span></h1>
        <p>A place to find people who bring your writing, photos, designs, and videos to life.</p>
        <div className="studio-actions"><Link href="/join" className="button primary large">Join the waitlist <ArrowUpRight size={18} /></Link><Link href="/explore" className="text-link">Find a creative <ArrowRight size={16} /></Link></div>
        <p className="studio-hero-note">For creators. One email to get started.</p>
      </div>
      <div className="studio-art" aria-label="Examples of creative work: a photo and an edited piece of writing">
        <div className="studio-art-top"><span>A little human perspective.</span><span>01 / 02</span></div>
        <div className="studio-art-photo"><Image src="/images/lake.jpg" alt="Mountain peaks reflected in a still alpine lake" width={720} height={480} sizes="(max-width: 760px) 90vw, 45vw" priority /></div>
        <div className="studio-art-note"><span className="art-label"><PenLine size={15} /> The edit</span><p><s>We are delighted to announce our latest offering.</s></p><p>We made something.<br />We think you’ll love it.</p><span className="art-note-rule" /></div>
      </div>
    </section>
    <section className="studio-services container" aria-labelledby="services-heading"><div className="studio-section-head"><h2 id="services-heading">Four ways<br /><span>to shape your idea.</span></h2><p>Bring a rough draft, a first idea, or something that just needs another pair of eyes.</p></div><div className="studio-service-grid">{tasks.map(({ id, name, text, icon: Icon }) => <Link href={'/start?category=' + id} key={id} className="studio-service"><Icon size={24} strokeWidth={1.4} /><h3>{name}</h3><p>{text}</p><ArrowUpRight size={18} className="service-arrow" /></Link>)}</div></section>
    <HomeComparisons />
    <section className="studio-process container"><div className="studio-section-head"><h2>A clear path<br /><span>from idea to done.</span></h2><Link href="/how-it-works" className="text-link">See how it works <ArrowRight size={16} /></Link></div><ol>{[['Share your idea', 'Say what you need and add a reference.'], ['Choose your creative', 'Find a style you like. Agree on the details.'], ['Make it yours', 'Review the work and share your feedback.']].map(([title, text], i) => <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
    <section className="studio-invite"><div className="container"><span className="release-label">For the people who make things</span><h2>A new home<br />for your craft.</h2><p>We’re welcoming our first writers, designers, and editors.</p><Link href="/join" className="button primary large">Join the waitlist <ArrowUpRight size={18} /></Link></div></section>
  </main>;
}
