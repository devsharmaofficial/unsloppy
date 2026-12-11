import Link from './native-link';
import './marketing.css';
const questions=[
 ['What is Unsloppy?', 'A place for small creative tasks across writing, photo editing, design, and video. Bring an idea and find a person whose style fits.'],
 ['How do I join as a creator?', 'Join the creator waitlist with your email. Then, if you want, tell us your craft and add a link to your work. You don’t need an account to join.'],
 ['Is joining the waitlist free?', 'Yes. Joining saves your interest in creator access. It does not guarantee a project or an invitation date.'],
 ['Do I need to finish my profile now?', 'No. The two profile questions are optional. Use your personal link to finish later.'],
 ['How do I access my existing account?', 'Use Sign in in the navigation. Once signed in, open Workspace to manage your projects.'],
 ['Can I bring an AI draft?', 'Yes. Share it as a starting point and explain what you want to change. Agree with your creative on which tools and edits are suitable.'],
 ['How do I choose a creative?', 'Open Find a creative to see published profiles and filter by craft. Browsing a profile does not book a project.']
];
export default function HelpContent(){return <main id="main" className="info-page container"><div className="info-intro"><h1>A little clarity.</h1><p>The essentials about joining and using Unsloppy.</p></div><div className="info-faq">{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div><div className="info-next"><p>Ready to share your work?</p><Link href="/join" className="button primary">Join the waitlist</Link></div></main>;}
