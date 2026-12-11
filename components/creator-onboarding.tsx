'use client';

import { useState } from 'react';
import Link from '@/components/native-link';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  ChevronDown,
  Code2,
  Sparkles,
} from 'lucide-react';
import { GoogleSignInButton } from '@/components/google-sign-in-button';
import { useAuth } from '@/components/auth-context';
import './creator-onboarding.css';

const DO_OPTIONS = [
  {
    id: 'create',
    title: 'Create Content',
    subtitle: 'Write, Design, Edit…',
    icon: 'sparkles',
  },
  {
    id: 'build',
    title: 'Build / Code',
    subtitle: 'Develop, Ship, Innovate',
    icon: 'code',
  },
  {
    id: 'other',
    title: 'Other',
    subtitle: 'Something else',
    icon: 'briefcase',
  },
] as const;

const INTEREST_OPTIONS = [
  { id: 'ai', label: 'AI & Tech' },
  { id: 'productivity', label: 'Productivity' },
  { id: 'design', label: 'Design' },
  { id: 'business', label: 'Business' },
] as const;

const COUNTRIES = [
  '🇮🇳 India',
  '🇺🇸 United States',
  '🇬🇧 United Kingdom',
  '🇨🇦 Canada',
  '🇦🇺 Australia',
  '🇩🇪 Germany',
  '🇫🇷 France',
  '🇸🇬 Singapore',
  '🇯🇵 Japan',
  '🌍 Other',
];

const CONTENT_OPTIONS = [
  {
    id: 'video',
    title: 'Short Videos',
    subtitle: 'Reels, Shorts, etc.',
    mappedCategory: 'video' as const,
  },
  {
    id: 'writing',
    title: 'Posts / Articles',
    subtitle: 'Tips, Thoughts, etc.',
    mappedCategory: 'writing' as const,
  },
  {
    id: 'design',
    title: 'Designs / Visuals',
    subtitle: 'Templates, Art, etc.',
    mappedCategory: 'design' as const,
  },
] as const;

function UnsloppyPillMark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect
        x="4"
        y="7"
        width="7.5"
        height="16"
        rx="3.75"
        transform="rotate(24 7.75 15)"
        fill="currentColor"
      />
      <rect
        x="15"
        y="5"
        width="7.5"
        height="16"
        rx="3.75"
        transform="rotate(24 18.75 13)"
        fill="currentColor"
      />
    </svg>
  );
}

function IntroTileIllustration() {
  return (
    <svg width="164" height="148" viewBox="0 0 164 148" fill="none" aria-hidden="true">
      <g stroke="#111113" strokeWidth="3.2" strokeLinecap="round">
        <line x1="124" y1="24" x2="136" y2="14" />
        <line x1="133" y1="40" x2="148" y2="38" />
        <line x1="129" y1="57" x2="142" y2="63" />
      </g>
      <rect
        x="34"
        y="34"
        width="84"
        height="84"
        rx="22"
        transform="rotate(-12 76 76)"
        fill="#141416"
      />
      <path
        d="M55 82c0-10.5 8.5-19 19-19s19 8.5 19 19h-10.5c0-4.7-3.8-8.5-8.5-8.5s-8.5 3.8-8.5 8.5H55Z"
        transform="rotate(-12 76 76)"
        fill="#ffffff"
      />
    </svg>
  );
}

function InterestArt({ id }: { id: (typeof INTEREST_OPTIONS)[number]['id'] }) {
  if (id === 'ai') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path
          d="M27 13c-6.5 0-11 4.2-11 10.2 0 1.4.3 2.7.9 3.9-2.2 1.4-3.4 3.8-3.4 6.4 0 4.2 3.3 7.5 7.7 7.5h5.8V13Zm2 0v28h5.8c4.4 0 7.7-3.3 7.7-7.5 0-2.6-1.2-5-3.4-6.4.6-1.2.9-2.5.9-3.9C40 17.2 35.5 13 29 13Z"
          fill="#6E94FF"
        />
        <path
          d="M21 21c2.5 0 4 1.5 4 3.8M35 21c-2.5 0-4 1.5-4 3.8M21 31c2.2 0 3.5 1.2 3.5 3M35 31c-2.2 0-3.5 1.2-3.5 3"
          stroke="#DCE6FF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'productivity') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <rect x="12" y="14" width="32" height="21" rx="3.5" fill="#2A2C32" />
        <rect x="14.5" y="16.5" width="27" height="16" rx="2" fill="#E9ECF2" />
        <path d="M8 37h40l-4 6H12l-4-6Z" fill="#C7CBD4" />
      </svg>
    );
  }
  if (id === 'design') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path
          d="M28 12c-9.5 0-16 6.8-16 15.2 0 7.2 5.4 13.8 13.4 13.8 2.2 0 3.6-1.4 3.6-3.2 0-1.2-.5-2.1-.5-3 0-1.5 1.2-2.6 2.8-2.6h3.2c5.4 0 9.5-3.8 9.5-9.2C44 16.8 37 12 28 12Z"
          fill="#F2D7AD"
        />
        <circle cx="20" cy="24" r="2.7" fill="#E65D45" />
        <circle cx="27" cy="19" r="2.7" fill="#F2B84B" />
        <circle cx="35" cy="22" r="2.7" fill="#5D9BE6" />
        <path d="M35 37l9-12" stroke="#5E7CE2" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect x="13" y="31" width="6" height="11" rx="2" fill="#D9DCE3" />
      <rect x="22" y="25" width="6" height="17" rx="2" fill="#BFC5D0" />
      <rect x="31" y="18" width="6" height="24" rx="2" fill="#9AA3B2" />
      <path d="M13 28l11-8 7 4 11-11" stroke="#E25243" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M37 13h5v5" stroke="#E25243" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MapPinIllustration() {
  return (
    <svg width="220" height="140" viewBox="0 0 220 140" fill="none" aria-hidden="true">
      <path d="M22 46l48-14v76l-48 14V46Z" fill="#EFEFF4" />
      <path d="M70 32l46 14v76l-46-14V32Z" fill="#E4E5EC" />
      <path d="M116 46l48-14v76l-48 14V46Z" fill="#F2F2F6" />
      <path d="M164 32l34 12v74l-34-10V32Z" fill="#E6E7EE" />
      <ellipse cx="112" cy="86" rx="18" ry="6" fill="rgba(17,17,19,0.12)" />
      <path
        d="M112 22c-12.7 0-23 10.1-23 22.6 0 15.2 23 39.4 23 39.4s23-24.2 23-39.4C135 32.1 124.7 22 112 22Z"
        fill="#141416"
      />
      <circle cx="112" cy="44" r="8" fill="#ffffff" />
      <g stroke="#111113" strokeWidth="2.8" strokeLinecap="round">
        <line x1="143" y1="22" x2="152" y2="14" />
        <line x1="149" y1="34" x2="161" y2="32" />
        <line x1="146" y1="47" x2="156" y2="51" />
      </g>
    </svg>
  );
}

function ContentArt({ id }: { id: (typeof CONTENT_OPTIONS)[number]['id'] }) {
  if (id === 'video') {
    return (
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <rect width="42" height="42" rx="11" fill="#3269D6" />
        <rect x="7" y="9" width="28" height="24" rx="5" fill="#4C86F7" />
        <path d="M18 16.5l9 4.5-9 4.5v-9Z" fill="#ffffff" />
      </svg>
    );
  }
  if (id === 'writing') {
    return (
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <rect width="42" height="42" rx="11" fill="#EAE6F6" />
        <rect x="9" y="8" width="24" height="26" rx="4" fill="#CFC4F2" />
        <line x1="14" y1="15" x2="28" y2="15" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="14" y1="21" x2="28" y2="21" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="14" y1="27" x2="23" y2="27" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect width="42" height="42" rx="11" fill="#CBE7DE" />
      <path d="M7 33l10-12 7 8 5-6 6 10H7Z" fill="#3B5B4A" />
      <circle cx="29" cy="14" r="3.5" fill="#7AC29C" />
    </svg>
  );
}

function CelebrationIllustration() {
  return (
    <svg width="92" height="92" viewBox="0 0 92 92" fill="none" aria-hidden="true">
      <path d="M22 68L40 24l28 28-46 16Z" fill="#F4B740" />
      <path d="M22 68L40 24l10 10-28 34Z" fill="#E36A53" />
      <path d="M35 55l18-18M29 61l13-13" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      <circle cx="62" cy="22" r="3.5" fill="#6E94FF" />
      <circle cx="72" cy="36" r="3" fill="#E36A53" />
      <circle cx="48" cy="16" r="2.8" fill="#2E9E5B" />
      <path d="M64 46l6 4M52 24l4-6" stroke="#8F6FE8" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export default function CreatorOnboarding() {
  const { member, loading: authLoading } = useAuth();
  const [step, setStep] = useState(0); // 0 = intro, 1..6 = steps, 7 = done
  const [roles, setRoles] = useState<string[]>(['create']);
  const [interest, setInterest] = useState<string>('ai');
  const [country, setCountry] = useState<string>(COUNTRIES[0]);
  const [contentTypes, setContentTypes] = useState<string[]>([]);
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const cleanHandle = username
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '');
  const usernameValid = cleanHandle.length >= 3;

  function toggleRole(id: string) {
    setRoles((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id],
    );
  }

  function toggleContent(id: string) {
    setContentTypes((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  }

  async function finishSetup(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (saving) return;
    setError('');

    const onboardingData = {
      roles,
      interest,
      country,
      contentTypes,
      username: cleanHandle || 'creator',
    };

    try {
      localStorage.setItem('unsloppy:creator-onboarding', JSON.stringify(onboardingData));
    } catch {
      // ignore storage errors
    }

    if (member) {
      setStep(7);
      return;
    }

    if (!email.trim().includes('@') || password.length < 10) {
      setError('Enter a valid email and a password of at least 10 characters.');
      return;
    }

    setSaving(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: cleanHandle || email.split('@')[0],
          email: email.trim(),
          password,
          role: 'creator',
        }),
      });
      const body = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(body.error || 'Could not create your account.');
      }

      const primaryCategory =
        CONTENT_OPTIONS.find((c) => c.id === contentTypes[0])?.mappedCategory ?? 'writing';
      await fetch('/api/creator/profile', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: cleanHandle || email.split('@')[0],
          category: primaryCategory,
          bio: `Creator based in ${country.replace(/^[^\w]+/, '').trim()} focusing on ${interest.toUpperCase()} and ${contentTypes.join(', ') || primaryCategory}.`,
          style: roles.join(', '),
          priceCents: 2500,
          published: false,
        }),
      }).catch(() => {});

      setStep(7);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create your account.');
    } finally {
      setSaving(false);
    }
  }

  const progressPct = step === 0 ? 0 : Math.min(100, (step / 6) * 100);

  return (
    <main id="main" className="onboard-shell">
      <div className="onboard-card">
        {step === 0 && (
          <>
            <Link href="/" className="onboard-brand" aria-label="Unsloppy home">
              <UnsloppyPillMark size={22} />
              <span>unsloppy</span>
            </Link>

            <div className="onboard-body">
              <h1 className="onboard-intro-title">
                Let&apos;s get
                <br />
                you set up!
              </h1>
              <p className="onboard-sub">
                Just a few quick things
                <br />
                to personalise your profile.
              </p>

              <div className="onboard-hero-art">
                <IntroTileIllustration />
              </div>
            </div>

            <div className="onboard-footer">
              <button
                type="button"
                className="onboard-cta"
                onClick={() => setStep(1)}
              >
                Get Started <ArrowRight size={17} />
              </button>
              <p className="onboard-signin-note">
                Already have an account? <Link href="/sign-in">Sign in</Link>
              </p>
            </div>
          </>
        )}

        {step >= 1 && step <= 6 && (
          <>
            <div className="onboard-topbar">
              <button
                type="button"
                className="onboard-back"
                aria-label="Go back"
                onClick={() => {
                  setError('');
                  setStep((s) => Math.max(0, s - 1));
                }}
              >
                <ArrowLeft size={16} />
              </button>
              <div className="onboard-progress-track" aria-hidden="true">
                <div
                  className="onboard-progress-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="onboard-step-count">{step} / 6</span>
            </div>

            {step === 1 && (
              <>
                <div className="onboard-body">
                  <h1>What do you do?</h1>
                  <p className="onboard-sub">Pick one (or more)</p>
                  <div className="onboard-list">
                    {DO_OPTIONS.map((opt) => {
                      const active = roles.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`onboard-option${active ? ' selected' : ''}`}
                          onClick={() => toggleRole(opt.id)}
                          aria-pressed={active}
                        >
                          <span className="onboard-option-icon" aria-hidden="true">
                            {opt.icon === 'sparkles' && <Sparkles size={19} />}
                            {opt.icon === 'code' && <Code2 size={19} />}
                            {opt.icon === 'briefcase' && <Briefcase size={19} />}
                          </span>
                          <span className="onboard-option-copy">
                            <strong>{opt.title}</strong>
                            <small>{opt.subtitle}</small>
                          </span>
                          <span className="onboard-radio" aria-hidden="true">
                            {active && <Check size={13} strokeWidth={3} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="onboard-footer">
                  <button
                    type="button"
                    className="onboard-cta"
                    disabled={roles.length === 0}
                    onClick={() => setStep(2)}
                  >
                    Next <ArrowRight size={17} />
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="onboard-body">
                  <h1>
                    What&apos;s your
                    <br />
                    main interest?
                  </h1>
                  <p className="onboard-sub">Choose one</p>
                  <div className="onboard-grid-2x2">
                    {INTEREST_OPTIONS.map((opt) => {
                      const active = interest === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`onboard-tile${active ? ' selected' : ''}`}
                          onClick={() => setInterest(opt.id)}
                          aria-pressed={active}
                        >
                          <InterestArt id={opt.id} />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="onboard-footer">
                  <button
                    type="button"
                    className="onboard-cta"
                    onClick={() => setStep(3)}
                  >
                    Next <ArrowRight size={17} />
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="onboard-body">
                  <h1>
                    Where are you
                    <br />
                    based?
                  </h1>
                  <p className="onboard-sub">Just your country</p>
                  <div className="onboard-country-wrap">
                    <label htmlFor="onboard-country" className="sr-only">
                      Country
                    </label>
                    <select
                      id="onboard-country"
                      className="onboard-country-select"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={17} className="onboard-country-chevron" aria-hidden="true" />
                  </div>
                  <div className="onboard-map-art">
                    <MapPinIllustration />
                  </div>
                </div>
                <div className="onboard-footer">
                  <button
                    type="button"
                    className="onboard-cta"
                    onClick={() => setStep(4)}
                  >
                    Next <ArrowRight size={17} />
                  </button>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div className="onboard-body">
                  <h1>
                    What kind of
                    <br />
                    content do you create?
                  </h1>
                  <p className="onboard-sub">Pick up to 2</p>
                  <div className="onboard-list">
                    {CONTENT_OPTIONS.map((opt) => {
                      const active = contentTypes.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`onboard-option${active ? ' selected' : ''}`}
                          onClick={() => toggleContent(opt.id)}
                          aria-pressed={active}
                        >
                          <span className="onboard-option-icon" aria-hidden="true">
                            <ContentArt id={opt.id} />
                          </span>
                          <span className="onboard-option-copy">
                            <strong>{opt.title}</strong>
                            <small>{opt.subtitle}</small>
                          </span>
                          <span className="onboard-radio" aria-hidden="true">
                            {active && <Check size={13} strokeWidth={3} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="onboard-footer">
                  <button
                    type="button"
                    className="onboard-cta"
                    disabled={contentTypes.length === 0}
                    onClick={() => setStep(5)}
                  >
                    Next <ArrowRight size={17} />
                  </button>
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <div className="onboard-body">
                  <h1>
                    Tell us your
                    <br />
                    username
                  </h1>
                  <p className="onboard-sub">This will be your public handle.</p>
                  <div className="onboard-username-wrap">
                    <label htmlFor="onboard-username" className="sr-only">
                      Username
                    </label>
                    <input
                      id="onboard-username"
                      type="text"
                      className="onboard-username-input"
                      placeholder="creator123"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      autoComplete="username"
                    />
                    {usernameValid && (
                      <span className="onboard-valid-badge" aria-label="Available">
                        <Check size={14} strokeWidth={3} />
                      </span>
                    )}
                  </div>
                  <div className="onboard-handle-preview">
                    <UnsloppyPillMark size={16} />
                    <span>unsloppy.com/u/{cleanHandle || 'creator123'}</span>
                  </div>
                </div>
                <div className="onboard-footer">
                  <button
                    type="button"
                    className="onboard-cta"
                    disabled={!usernameValid}
                    onClick={() => {
                      if (member) {
                        void finishSetup();
                      } else {
                        setStep(6);
                      }
                    }}
                  >
                    Next <ArrowRight size={17} />
                  </button>
                </div>
              </>
            )}

            {step === 6 && (
              <form className="onboard-body" onSubmit={finishSetup}>
                <div className="onboard-body">
                  <h1>
                    Save your
                    <br />
                    creator account
                  </h1>
                  <p className="onboard-sub">
                    Claim <strong>unsloppy.com/u/{cleanHandle}</strong>
                  </p>
                  <div className="onboard-account-fields">
                    <div className="onboard-google-wrap">
                      <GoogleSignInButton text="Continue with Google" />
                    </div>
                    <div className="onboard-or">
                      <span>or</span>
                    </div>
                    <label htmlFor="onboard-email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="onboard-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Your email address"
                      className="onboard-field-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <label htmlFor="onboard-password" className="sr-only">
                      Password
                    </label>
                    <input
                      id="onboard-password"
                      type="password"
                      required
                      minLength={10}
                      autoComplete="new-password"
                      placeholder="Password (10+ characters)"
                      className="onboard-field-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  {error && (
                    <p className="onboard-error" role="alert">
                      {error}
                    </p>
                  )}
                </div>
                <div className="onboard-footer">
                  <button
                    type="submit"
                    className="onboard-cta"
                    disabled={saving || authLoading}
                  >
                    {saving ? 'Creating account…' : 'Create Account'}
                    {!saving && <ArrowRight size={17} />}
                  </button>
                </div>
              </form>
            )}
          </>
        )}

        {step === 7 && (
          <>
            <div className="onboard-topbar">
              <div className="onboard-progress-track" aria-hidden="true">
                <div className="onboard-progress-fill" style={{ width: '100%' }} />
              </div>
              <span className="onboard-step-count">6 / 6</span>
            </div>

            <div className="onboard-done">
              <CelebrationIllustration />
              <h1 style={{ marginTop: 22 }}>You&apos;re all set!</h1>
              <p className="onboard-sub">Welcome to Unsloppy</p>
              <div className="onboard-done-underline" aria-hidden="true" />
            </div>

            <div className="onboard-footer">
              <Link href="/explore" className="onboard-cta">
                Start Exploring <ArrowRight size={17} />
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
