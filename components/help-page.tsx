'use client';
import { useState } from 'react';
import { Search, Plus, HandHeart, LockKeyhole, PenLine } from 'lucide-react';
import Link from '@/components/native-link';

const questions = [
  {
    q: 'What is Unsloppy?',
    a: 'A marketplace idea for small creative tasks: writing a post, editing a photo, refining an icon, or giving a short video the right feeling. You bring the idea and choose someone whose style you like.',
  },
  {
    q: 'What can I do in this version?',
    a: 'Explore sample creators, save your favorites, create a step-by-step brief, attach reference files, add private notes, and export your brief. You can also prepare a creator profile. Real hiring, accounts, payments, and messaging are not connected.',
  },
  {
    q: 'Are these real creators and prices?',
    a: 'The profiles and portfolios demonstrate the experience. Names, services, and USD prices are illustrative. They are not live offers, and selecting a profile does not contact or book a real person.',
  },
  {
    q: 'Where are my briefs and files saved?',
    a: 'In the browser on this device. Briefs and preferences use browser storage; reference files stay in a local browser database. They are not uploaded to a creator and do not sync across devices. Clearing site data removes them. Export important briefs and keep copies of original files.',
  },
  {
    q: 'What does “human touch” mean?',
    a: 'Our intended creator standard is personally authored or edited work. Ordinary creative tools are fine; generative text and image production would need a separate, explicit agreement. The live marketplace will need a review and enforcement process before making verification claims.',
  },
  {
    q: 'Can I bring something I made with AI?',
    a: 'Yes. You can bring an AI draft or an edited image as a starting point. Tell the creator what is yours, what needs changing, and what tools are acceptable. The useful part is a person understanding your intent and making thoughtful creative decisions.',
  },
  {
    q: 'Can you guarantee an AI detector won’t flag my work?',
    a: 'No. Detectors can make mistakes, including flagging human writing. Unsloppy is about useful, personal creative work, not promises about evading detection.',
  },
  {
    q: 'Can I get help with an application or assignment?',
    a: 'Feedback, tutoring, and editing should follow the rules of the application, school, or organization. If they require your own writing, use support to improve your own work rather than having someone write the submission for you.',
  },
  {
    q: 'How will revisions and payments work?',
    a: 'The planned service uses clear packages with a defined deliverable and revision allowance. Live payment, cancellation, and refund rules must be established before hiring opens. No money is collected in this preview.',
  },
  {
    q: 'Can I remove or export my work?',
    a: 'Open a brief in My space and choose Export brief to download the text. You can download attached reference files individually or archive a brief. To permanently remove all locally stored data, clear this site’s storage in your browser settings.',
  },
];

export default function HelpContent() {
  const [query, setQuery] = useState('');
  const filtered = questions.filter((q) =>
    (q.q + ' ' + q.a).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main id="main" className="help-page container">
      <div className="page-intro">
        <span className="eyebrow">A LITTLE CLARITY</span>
        <h1>
          Good questions.
          <br />
          <em>Straight answers.</em>
        </h1>
        <div className="search-field">
          <Search size={20} aria-hidden="true" />
          <label className="sr-only" htmlFor="help-search">
            Search questions
          </label>
          <input
            id="help-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What would you like to know?"
          />
        </div>
      </div>
      <div className="help-layout">
        <div className="faq-list">
          {filtered.length ? (
            filtered.map((q) => (
              <details key={q.q}>
                <summary>
                  {q.q}
                  <Plus size={18} aria-hidden="true" />
                </summary>
                <p>{q.a}</p>
              </details>
            ))
          ) : (
            <p className="no-questions" role="status">
              No matching questions. Try “files”, “payments”, or “creators”.
            </p>
          )}
        </div>
        <aside className="promise-card">
          <HandHeart size={30} aria-hidden="true" />
          <h2>
            The little things
            <br />
            we care about.
          </h2>
          <div>
            <PenLine size={19} aria-hidden="true" />
            <p>Your voice stays yours.</p>
          </div>
          <div>
            <LockKeyhole size={19} aria-hidden="true" />
            <p>Your work stays private.</p>
          </div>
          <div>
            <HandHeart size={19} aria-hidden="true" />
            <p>Creative time deserves respect.</p>
          </div>
          <Link href="/how-it-works" className="text-link">
            See how it works
          </Link>
        </aside>
      </div>
    </main>
  );
}
