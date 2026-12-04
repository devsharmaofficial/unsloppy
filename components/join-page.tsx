'use client';
import { useState, useEffect } from 'react';
import Link from '@/components/native-link';
import { Check, PenLine, Heart, ChevronLeft } from 'lucide-react';
import { useStore } from '@/components/store';
import { useAuth } from '@/components/auth-context';
import { Mark, CategoryIcon } from '@/components/ui-kit';
import { categories, downloadText } from '@/lib/marketplace';

export default function JoinContent() {
  const { data, ready, saveCreator } = useStore();
  const { member, loading: authLoading } = useAuth();
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '',
    category: 'writing',
    bio: '',
    portfolio: '',
    style: '',
    price: '25',
  });
  const [error, setError] = useState('');
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (ready && Object.keys(data.creatorDraft).length) {
      setForm((f) => ({ ...f, ...data.creatorDraft }));
    }
  }, [ready, data.creatorDraft]);

  function next() {
    if (step === 0 && form.name.trim().length < 2) {
      setError('Add the name you’d like people to see.');
      return;
    }
    if (step === 1 && form.bio.trim().length < 30) {
      setError('Tell us a little more about your approach (at least 30 characters).');
      return;
    }
    if (step === 1 && form.portfolio && !/^https:\/\/.+\..+/.test(form.portfolio)) {
      setError('Use a full portfolio link starting with https://.');
      return;
    }
    if (
      step === 2 &&
      (!Number.isFinite(Number(form.price)) || Number(form.price) < 5 || Number(form.price) > 1000)
    ) {
      setError('Choose a starting price from $5 to $1,000.');
      return;
    }
    setError('');
    if (step === 2) {
      saveCreator(form);
      setComplete(true);
    } else {
      setStep((s) => s + 1);
    }
  }

  return (
    <main id="main" className="join-page">
      {authLoading ? (
        <div className="container creator-form-layout"><p className="page-loading">Checking your account…</p></div>
      ) : !member ? (
        <section className="container join-hero">
          <div>
            <span className="eyebrow">CREATOR PROFILES REQUIRE AN ACCOUNT</span>
            <h1>Keep your<br/><em>work yours.</em></h1>
            <p>Create a free creator account first. Then your profile can be saved securely and reviewed from your creator desk.</p>
            <div className="button-row" style={{justifyContent:'flex-start'}}>
              <Link href="/sign-up" className="button primary large">Create an account</Link>
              <Link href="/sign-in?next=%2Fjoin" className="button outline large">Sign in</Link>
            </div>
          </div>
        </section>
      ) : member.role !== 'creator' ? (
        <section className="container join-hero">
          <div>
            <span className="eyebrow">USE A CREATOR ACCOUNT</span>
            <h1>Your creator<br/><em>profile starts here.</em></h1>
            <p>You’re signed in as a customer. Sign out, then create a separate account and choose “I make things for people.”</p>
            <Link href="/workspace" className="button outline large">Back to my space</Link>
          </div>
        </section>
      ) : !started ? (
        <>
          <section className="container join-hero">
            <div>
              <span className="eyebrow">FOR PEOPLE WITH A LITTLE SOMETHING</span>
              <h1>
                Your taste
                <br />
                is your
                <br />
                <em>thing.</em>
              </h1>
              <p>
                The way you write. The colors you notice.
                <br />
                The details you just can’t leave alone.
                <br />
                There’s someone who needs that.
              </p>
              <button type="button" onClick={() => setStarted(true)} className="button primary large">
                Create my profile
              </button>
              <span className="join-preview-note">
                Save a profile draft. Applications aren’t open yet.
              </span>
            </div>
            <div className="creator-poster" aria-hidden="true">
              <div className="poster-tape" />
              <span className="tiny-label">GOOD AT THE LITTLE THINGS?</span>
              <div className="poster-mark">
                <Mark />
              </div>
              <p>
                you have
                <br />
                <em>good taste.</em>
              </p>
              <div className="poster-stamp">PUT IT TO GOOD USE</div>
            </div>
          </section>
          <section className="container creator-values">
            <div>
              <PenLine size={25} aria-hidden="true" />
              <h2>Your own way.</h2>
              <p>Build a profile around your work and the things you love making.</p>
            </div>
            <div>
              <Heart size={25} aria-hidden="true" />
              <h2>The right people.</h2>
              <p>Let people find you through your style, with briefs that give you direction.</p>
            </div>
            <div>
              <Check size={25} aria-hidden="true" />
              <h2>A clear little task.</h2>
              <p>Set a scope, a starting price, and a revision limit that respects your time.</p>
            </div>
          </section>
        </>
      ) : (
        <div className="creator-form-layout container">
          <button
            type="button"
            className="back-link"
            onClick={() => (step && !complete ? setStep(step - 1) : setStarted(false))}
          >
            <ChevronLeft size={17} aria-hidden="true" />
            Back
          </button>
          {complete ? (
            <div className="creator-complete">
              <span className="success-mark">
                <Check size={40} aria-hidden="true" />
              </span>
              <span className="eyebrow">A GOOD BEGINNING</span>
              <h1>
                Your taste.
                <br />
                <em>On the page.</em>
              </h1>
              <p>Your profile draft is saved on this device. It hasn’t been submitted or published.</p>
              <div className="creator-draft-card">
                <span className="avatar yellow">{form.name.slice(0, 2).toUpperCase()}</span>
                <div>
                  <strong>{form.name}</strong>
                  <p>{form.bio}</p>
                  <span>
                    {form.style} · From ${form.price} USD
                  </span>
                </div>
              </div>
              <div className="button-row">
                <button
                  type="button"
                  className="button primary"
                  onClick={() =>
                    downloadText(
                      'unsloppy-creator-profile.txt',
                      `Unsloppy creator profile draft\n\n${form.name}\nCategory: ${form.category}\n\n${form.bio}\n\nStyle: ${form.style}\nPortfolio: ${form.portfolio}\nStarting price: $${form.price} USD\n\nSaved locally; not submitted.`
                    )
                  }
                >
                  Export my profile
                </button>
                <button
                  type="button"
                  className="button outline"
                  onClick={() => {
                    setComplete(false);
                    setStep(0);
                  }}
                >
                  Edit profile
                </button>
              </div>
            </div>
          ) : (
            <div className="creator-form">
              <span className="eyebrow">YOUR CREATOR PROFILE · {step + 1} OF 3</span>
              <h1>
                {['First, a little\nabout you.', 'Show us your\npoint of view.', 'Your work.\nYour terms.'][
                  step
                ]
                  .split('\n')
                  .map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
              </h1>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  next();
                }}
                className="form-stack"
              >
                {step === 0 ? (
                  <>
                    <label>
                      Your display name
                      <input
                        value={form.name}
                        autoComplete="nickname"
                        maxLength={50}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="What should we call you?"
                      />
                    </label>
                    <fieldset>
                      <legend>Your main craft</legend>
                      <div className="creator-category-grid">
                        {categories.map((c) => (
                          <button
                            type="button"
                            key={c.id}
                            className={`category-pick ${form.category === c.id ? 'chosen' : ''}`}
                            onClick={() => setForm({ ...form, category: c.id })}
                            aria-pressed={form.category === c.id}
                          >
                            <CategoryIcon kind={c.id} />
                            {c.name}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  </>
                ) : step === 1 ? (
                  <>
                    <label>
                      A little about your approach
                      <textarea
                        rows={4}
                        value={form.bio}
                        onChange={(e) => setForm({ ...form, bio: e.target.value })}
                        maxLength={500}
                        placeholder="What do you enjoy making? What makes your work yours?"
                      />
                    </label>
                    <label>
                      Portfolio link{' '}
                      <span className="field-helper">
                        Optional. A website or collection of your own work.
                      </span>
                      <input
                        type="url"
                        value={form.portfolio}
                        onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
                        placeholder="https://"
                      />
                    </label>
                    <label>
                      Your style, in a few words
                      <input
                        maxLength={70}
                        value={form.style}
                        onChange={(e) => setForm({ ...form, style: e.target.value })}
                        placeholder="Warm, conversational, a little witty"
                      />
                    </label>
                  </>
                ) : (
                  <>
                    <label>
                      Starting price for a small task (USD)
                      <input
                        type="number"
                        min={5}
                        max={1000}
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                      />
                    </label>
                    <div className="review-notice">
                      <Heart size={20} aria-hidden="true" />
                      <p>
                        Price for the whole task: understanding the brief, making the work, and one
                        revision. Your time matters.
                      </p>
                    </div>
                    <p className="small-note">
                      This creates a local draft, not a creator account. Your profile won’t be visible
                      to other people.
                    </p>
                  </>
                )}
                {error && (
                  <p className="field-error" role="alert">
                    {error}
                  </p>
                )}
                <button type="submit" className="button primary">
                  {step === 2 ? 'Save profile draft' : 'Continue'}
                </button>
              </form>
            </div>
          )}
        </div>
      )}
      <div className="join-help container">
        <p>Wondering how the human-work promise works?</p>
        <Link href="/help" className="text-link">
          Read the details
        </Link>
      </div>
    </main>
  );
}
