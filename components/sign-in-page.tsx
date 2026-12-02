'use client';
import { Suspense, useState, useEffect } from 'react';
import Link from '@/components/native-link';
import { useSearchParams } from 'next/navigation';
import { GoogleSignInButton } from '@/components/google-sign-in-button';

function SignInForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();

  useEffect(() => {
    const errorParam = searchParams.get('error');
    if (errorParam) {
      setError(errorParam);
    }
  }, [searchParams]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const r = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const b = (await r.json()) as { error?: string };
      if (!r.ok) throw new Error(b.error);
      window.location.href = '/workspace';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main" className="auth-page container">
      <div className="auth-card">
        <span className="eyebrow">WELCOME BACK</span>
        <h1>
          Your little things,
          <br />
          <em>right this way.</em>
        </h1>
        <p>Sign in to manage briefs, messages, and your creative work.</p>

        <div style={{ marginTop: '1.5rem' }}>
          <GoogleSignInButton text="Sign in with Google" />
        </div>

        <div className="auth-divider">
          <span>or with email</span>
        </div>

        <form onSubmit={submit} className="form-stack">
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button primary" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="auth-switch">
          New here?{' '}
          <Link href="/sign-up" className="text-link">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function SignInContent() {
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
      <SignInForm />
    </Suspense>
  );
}
