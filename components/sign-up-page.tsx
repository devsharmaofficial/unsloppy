'use client';
import { Suspense, useState, useEffect } from 'react';
import Link from '@/components/native-link';
import { useSearchParams } from 'next/navigation';
import { GoogleSignInButton } from '@/components/google-sign-in-button';
import { useAuth } from '@/components/auth-context';
import './sign-up.css';

function AuthSplitForm({ mode }: { mode: 'signin' | 'signup' }) {
  const isSignIn = mode === 'signin';
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [details, setDetails] = useState(false);
  const { member, loading: authLoading } = useAuth();

  const searchParams = useSearchParams();

  useEffect(() => {
    const errorParam = searchParams.get('error');
    if (errorParam) {
      setError(errorParam);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!authLoading && member) {
      setForm((current) => ({ ...current, name: member.name, email: member.email, role: member.role === 'creator' ? 'creator' : 'customer' }));
    }
  }, [authLoading, member]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (member) {
      window.location.href = member.role === 'creator' ? '/creator' : '/workspace';
      return;
    }
    if (!details) { setDetails(true); return; }
    setLoading(true);
    setError('');
    try {
      const endpoint = isSignIn ? '/api/auth/login' : '/api/auth/register';
      const payload = isSignIn ? { email: form.email, password: form.password } : form;
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const b = (await r.json()) as { error?: string };
      if (!r.ok) throw new Error(b.error);
      window.location.href = isSignIn
        ? '/workspace'
        : form.role === 'creator'
          ? '/join'
          : '/workspace';
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isSignIn
            ? 'Could not sign in.'
            : 'Could not create your account.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main" className="signup-clean">
      <header className="signup-nav"><Link href="/" aria-label="Unsloppy home" className="signup-logo">✳</Link><nav aria-label="Auth navigation"><Link href="/how-it-works">Overview</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/help">FAQ</Link></nav></header>
      <div className="signup-layout"><div className="signup-form">
        <h1>
          {details
            ? isSignIn
              ? 'Welcome back.'
              : 'Make yourself at home.'
            : 'Welcome to Unsloppy'}
          <span>
            {details
              ? isSignIn
                ? 'Enter your password to sign in.'
                : 'A few details to get started.'
              : 'Your creative space, made simple.'}
          </span>
        </h1>

        <div style={{ marginTop: '1.5rem' }}>
          <GoogleSignInButton text="Continue with Google" />
        </div>

        <div className="auth-divider">
          <span>or</span>
        </div>

        <form onSubmit={submit} className="form-stack">
          {details && !isSignIn && <label>
            <span className="sr-only">Your name</span>
            <input
              required
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>}
          <label>
            <span className="sr-only">Email</span>
            <input
              type="email"
              autoComplete="email"
              required
              placeholder="Your email address"
              readOnly={Boolean(member)}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          {details && isSignIn && <label>
            <span className="sr-only">Password</span>
            <input
              type="password"
              autoComplete="current-password"
              required
              placeholder="Your password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>}
          {details && !isSignIn && <><label>
            Password
            <input
              type="password"
              minLength={10}
              autoComplete="new-password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <span className="field-helper">At least 10 characters.</span>
          </label>
          <label>
            How will you use Unsloppy?
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="customer">I need a creative</option>
              <option value="creator">I make things for people</option>
            </select>
          </label></>}
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button primary" disabled={loading || authLoading}>
            {loading
              ? isSignIn
                ? 'Signing in…'
                : 'Creating…'
              : member
                ? 'Continue to my space'
                : details
                  ? isSignIn
                    ? 'Sign in'
                    : 'Create account'
                  : 'Continue with email'}
          </button>
        </form>
        <p className="signup-legal">
          By {isSignIn ? 'signing in' : 'signing up'}, you agree to the <Link href="/terms">Terms of Use</Link>, <Link href="/privacy">Privacy Notice</Link>,<br /> and <Link href="/privacy">Cookie Notice</Link>
        </p>

      </div><aside className="signup-visual" aria-label="Creative work on Unsloppy"><div className="signup-preview"><div className="signup-preview-bar">✳ unsloppy <span>Your workspace</span></div><div className="signup-preview-body"><span className="signup-preview-label">ROOM FOR YOUR IDEAS</span><h2>What are you making?</h2><div className="signup-preview-grid"><div className="signup-paper"><small>WORDS</small><p>A good idea.<br/>In your own words.</p><i/><i/><i/></div><div className="signup-photo"><img src="/images/lake.jpg" alt="A mountain lake, a photo editing example"/><span>PHOTO EDITING</span></div></div><div className="signup-preview-task"><span>✳</span><div>Your next creative task<small>Start with a rough idea.</small></div><b>↗</b></div></div></div></aside></div>
    </main>
  );
}

export function AuthSplitContent({ mode }: { mode: 'signin' | 'signup' }) {
  return (
    <Suspense
      fallback={
        <main id="main" className="auth-page container">
          <div className="auth-card">
            <p>Loading…</p>
          </div>
        </main>
      }
    >
      <AuthSplitForm mode={mode} />
    </Suspense>
  );
}

export default function SignUpContent() {
  return <AuthSplitContent mode="signup" />;
}
