'use client';
import { Suspense, useState, useEffect } from 'react';
import Link from '@/components/native-link';
import { useSearchParams } from 'next/navigation';
import { GoogleSignInButton } from '@/components/google-sign-in-button';

function SignUpForm() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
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
      const r = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      });
      const b = (await r.json()) as { error?: string };
      if (!r.ok) throw new Error(b.error);
      window.location.href = form.role === 'creator' ? '/join' : '/workspace';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create your account.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main" className="auth-page container">
      <div className="auth-card">
        <span className="eyebrow">MAKE IT YOURS</span>
        <h1>
          Start with
          <br />
          <em>one little thing.</em>
        </h1>
        <p>Create a secure account to keep your briefs and conversations in one place.</p>

        <div style={{ marginTop: '1.5rem' }}>
          <GoogleSignInButton text="Sign up with Google" />
        </div>

        <div className="auth-divider">
          <span>or with email</span>
        </div>

        <form onSubmit={submit} className="form-stack">
          <label>
            Your name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label>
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
          </label>
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button primary" disabled={loading}>
            {loading ? 'Creating…' : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{' '}
          <Link href="/sign-in" className="text-link">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function SignUpContent() {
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
      <SignUpForm />
    </Suspense>
  );
}
