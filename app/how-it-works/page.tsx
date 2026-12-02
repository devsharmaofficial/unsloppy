import Link from '@/components/native-link';
import { PenLine, Check, MessageCircle, Heart, FileText } from 'lucide-react';
import { Mark } from '@/components/ui-kit';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, webPageGraphSchema } from '@/lib/seo';

const DESCRIPTION =
  'See how Unsloppy works: bring a rough draft, photo, design idea, or video clip, pick a creative style that fits, and shape the details together.';

export const metadata = buildPageMetadata({
  title: 'How it works',
  description: DESCRIPTION,
  path: '/how-it-works',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageGraphSchema({
          title: 'How it works · Unsloppy',
          description: DESCRIPTION,
          path: '/how-it-works',
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'How it works', path: '/how-it-works' },
          ],
        })}
      />
      <main id="main">
        <section className="how-hero container">
          <span className="eyebrow">A SMALL TASK SHOULDN’T BE A BIG TASK.</span>
          <h1>
            You bring the idea.
            <br />
            <em>Someone gets it.</em>
          </h1>
          <p>A few thoughtful steps from “not quite” to something that feels like you.</p>
          <Link href="/start" className="button primary large">
            Start your little thing
          </Link>
        </section>
        <section className="how-steps container">
          <article>
            <div className="step-visual yellow" aria-hidden="true">
              <div className="example-brief">
                <span className="tiny-label">
                  <PenLine size={14} /> YOUR THOUGHTS
                </span>
                <p>
                  I made something.
                  <br />
                  I want to tell people.
                  <br />
                  But I don’t want to
                  <br />
                  sound like a press release.
                </p>
                <span className="scribble-line">that’s a perfectly good brief.</span>
              </div>
            </div>
            <div className="step-explanation">
              <span className="eyebrow">BRING YOUR THING</span>
              <h2>
                A rough idea
                <br />
                is plenty.
              </h2>
              <p>
                Paste your notes. Add your photo. Tell us what’s missing. You can bring an AI draft,
                a half-finished project, or just your own thoughts.
              </p>
              <div className="how-check">
                <Check size={17} aria-hidden="true" /> Choose a task and a feeling.
              </div>
              <div className="how-check">
                <Check size={17} aria-hidden="true" /> Keep the details that matter to you.
              </div>
            </div>
          </article>
          <article>
            <div className="step-visual blue" aria-hidden="true">
              <div className="example-match">
                <span className="match-avatar">m.</span>
                <p>
                  “A little less polished.
                  <br />
                  A little more personal.
                  <br />
                  I know the feeling.”
                </p>
                <div>
                  <span>Conversational</span>
                  <span>Warm</span>
                </div>
                <Heart size={25} />
              </div>
            </div>
            <div className="step-explanation">
              <span className="eyebrow">FIND YOUR PERSON</span>
              <h2>
                Good work starts
                <br />
                with a good fit.
              </h2>
              <p>
                Look through styles and examples. Choose someone whose work feels right. Agree on
                the task, price, and timing before any work begins.
              </p>
              <Link href="/explore" className="text-link">
                Find your kind of creative
              </Link>
            </div>
          </article>
          <article>
            <div className="step-visual pink" aria-hidden="true">
              <div className="example-feedback">
                <MessageCircle size={30} />
                <p>
                  “Yes. That’s
                  <br />
                  <em>exactly it.</em>”
                </p>
                <span>
                  <Check size={16} /> a little more you.
                </span>
              </div>
            </div>
            <div className="step-explanation">
              <span className="eyebrow">GET THE DETAILS RIGHT</span>
              <h2>
                Your feedback
                <br />
                makes it yours.
              </h2>
              <p>
                Once you sign in, your request can move through payment, creator matching,
                delivery, and revisions in one place.
              </p>
              <Link href="/workspace" className="text-link">
                Open my space
              </Link>
            </div>
          </article>
        </section>
        <section className="promise-band">
          <div className="container">
            <Mark />
            <div>
              <h2>A person behind the work.</h2>
              <p>
                Our intended standard: original creative work, a clear scope, and care for your
                voice. No promises about beating AI detectors.
              </p>
            </div>
            <Link href="/help" className="button outline">
              Read our promise
            </Link>
          </div>
        </section>
        <section className="preview-explainer container">
          <FileText size={27} aria-hidden="true" />
          <div>
            <h2>A first look at Unsloppy</h2>
            <p>
              Explore sample creators and build a brief. Sign in to send a live request, then follow
              payment, delivery, messaging, and revisions from your request page.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
