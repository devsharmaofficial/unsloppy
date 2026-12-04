'use client';
import { useState, useEffect } from 'react';
import Link from '@/components/native-link';
import { Check, PenLine, Heart, ChevronLeft } from 'lucide-react';
import { useAuth } from '@/components/auth-context';
import { Mark, CategoryIcon } from '@/components/ui-kit';
import { categories, downloadText } from '@/lib/marketplace';

export default function JoinContent() {
  const { member, loading: authLoading, refresh } = useAuth();
  const [saving, setSaving] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [published, setPublished] = useState(false);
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
    setForm({ name: member?.name || '', category: 'writing', bio: '', portfolio: '', style: '', price: '25' });
    setStarted(false);
    setComplete(false);
    setStep(0);
    setError('');
    setPublished(false);
  }, [member?.id]);

  useEffect(() => {
    if (member?.role !== 'creator' || complete) return;
    let cancelled = false;
    setProfileLoading(true);
    fetch('/api/creator/profile').then(async response => {
      if (!response.ok) throw new Error('Could not load your profile. Reload this page to try again.');
      const result = await response.json() as { profile: null | { category: string; bio: string; portfolio: string | null; style: string; priceCents: number; published: boolean } };
      if (!cancelled && result.profile) {
        const profile = result.profile;
        setPublished(profile.published);
        setForm({ name: member.name, category: profile.category, bio: profile.bio, portfolio: profile.portfolio || '', style: profile.style, price: String(profile.priceCents / 100) });
      }
      if (!cancelled) setProfileLoading(false);
    }).catch(() => { if (!cancelled) setError('Could not load your profile. Reload this page to try again.'); });
    return () => { cancelled = true; };
  }, [member?.id, member?.role, complete]);

  async function next() {
    if (!member || saving) return;
    if (step === 0 && form.name.trim().length < 2) {
      setError('Add the name you’d like people to see.');
      return;
    }
    if (step === 1 && form.bio.trim().length < 30) {
      setError('Your approach needs at least 30 characters. Add more detail in the first text box.');
      return;
    }
    if (step === 1 && !form.style.trim()) {
      setError('Describe your style in a few words.');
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
      setSaving(true);
      try {
        const response = await fetch('/api/creator/profile', {method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify({...form,priceCents:Math.round(Number(form.price)*100),published})});
        const result = await response.json() as { error?: string };
        if (!response.ok) throw new Error(result.error || 'Could not save your profile. Please try again.');
        setComplete(true);
        await refresh();
      } catch (err) { setError(err instanceof Error ? err.message : 'Could not save your profile.'); }
      finally { setSaving(false); }
    } else {
      setStep((s) => s + 1);
    }
  }

  return (
    <main id="main" className="join-page creator-onboarding">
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
      ) : member.role === 'customer' && !started ? (
        <section className="container join-hero">
          <div>
            <span className="eyebrow">BECOME A CREATOR</span>
            <h1 style={{fontSize:'clamp(36px, 5vw, 64px)'}}>Add your<br/><em>creative side.</em></h1>
            <p>Use your existing account to offer creative work. You can still request work and keep your existing briefs.</p>
            <ol className="onboarding-steps"><li>Your craft and display name</li><li>Your approach and portfolio</li><li>Your starting price</li></ol>
            <div className="button-row onboarding-actions">
            <button type="button" className="button primary large" onClick={()=>setStarted(true)}>Set up creator profile</button>
            <Link href="/workspace" className="button outline large">Back to my space</Link>
            </div>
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
              <button type="button" disabled={profileLoading} onClick={() => setStarted(true)} className="button primary large">
                {profileLoading ? 'Loading profile…' : 'Set up or edit my profile'}
              </button>
              {error && <p className="field-error" role="alert">{error}</p>}
              <span className="join-preview-note">
                Save a private profile to your account. Manage it from your creator desk.
              </span>
              <Link href="/creator" className="text-link">Already have a profile? Open creator desk</Link>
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
            disabled={saving}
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
              <p>Your profile is saved to your account. {published ? 'Your existing publication status is unchanged.' : 'It is private and has not been published.'}</p>
              <Link href="/creator" className="button primary">Open creator desk</Link>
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
                      `Unsloppy creator profile\n\n${form.name}\nCategory: ${form.category}\n\n${form.bio}\n\nStyle: ${form.style}\nPortfolio: ${form.portfolio}\nStarting price: $${form.price} USD\n\nPrivate profile saved to your account.`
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
                    <label htmlFor="creator-bio">
                      A little about your approach
                      <span className="field-helper">
                        {form.bio.trim().length}/30 characters minimum
                      </span>
                      <textarea
                        id="creator-bio"
                        rows={4}
                        value={form.bio}
                        aria-invalid={Boolean(error && form.bio.trim().length < 30)}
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
                    <label htmlFor="creator-style">
                      Your style, in a few words
                      <span className="field-helper">A short description of your style</span>
                      <input
                        id="creator-style"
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
                      This saves a private creator profile to your account and enables your creator desk. You can still request work.
                    </p>
                  </>
                )}
                {error && (
                  <p className="field-error" role="alert">
                    {error}
                  </p>
                )}
                <button type="submit" className="button primary" disabled={saving}>
                  {saving ? 'Saving…' : step === 2 ? 'Save creator profile' : 'Continue'}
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
