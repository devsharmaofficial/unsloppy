import Link from '@/components/native-link';
import { ArrowUpRight } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import '@/components/marketing.css';

export const metadata = buildPageMetadata({title:'How it works',description:'Share a creative task, choose a creative, and review the work together.',path:'/how-it-works'});
export default function Page(){
 return <main id="main" className="info-page container">
  <div className="info-intro"><span className="eyebrow">How Unsloppy works</span><h1>Your idea.<br />A person to help.</h1><p>We’re welcoming creators first. Here’s how projects will work when the directory opens.</p></div>
  <ol className="info-steps">
   <li><span>01 / Your brief</span><h2>Share the task</h2><p>Tell us what you need. Add a draft, photo, or reference to explain your idea.</p></li>
   <li><span>02 / Your creative</span><h2>Find the right fit</h2><p>Browse styles and work. Agree on the scope, price, and timing before work begins.</p></li>
   <li><span>03 / Your feedback</span><h2>Review the result</h2><p>Keep messages, files, and revisions together in your workspace.</p></li>
  </ol>
  <div className="info-next"><div><h2>Making things for others?</h2><p>Join the creator waitlist with your email. Choose your skills and add a work link if you have one.</p></div><Link href="/join" className="button primary">Join the waitlist <ArrowUpRight size={18}/></Link></div>
  <div className="info-next"><div><h2>Have a project in mind?</h2><p>Browse the product preview and put together your brief.</p></div><Link href="/start" className="text-link">Preview the brief <ArrowUpRight size={18}/></Link></div>
 </main>;
}
