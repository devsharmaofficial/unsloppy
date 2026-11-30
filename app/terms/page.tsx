import type { Metadata } from 'next';
import Link from '@/components/native-link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Unsloppy Terms of Service',
};

export default function TermsPage() {
  return (
    <main id="main" className="container" style={{ padding: '60px 20px', maxWidth: '860px', margin: '0 auto', lineHeight: '1.8' }}>
      <span className="eyebrow">LEGAL & TERMS</span>
      <h1 style={{ fontSize: '42px', margin: '15px 0 25px' }}>Terms of Service</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '30px' }}>Last updated: November 30, 2026</p>

      <section style={{ marginBottom: '32px' }}>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By creating an account or accessing Unsloppy at <Link href="/" className="text-link">unsloppy.vercel.app</Link>, you agree to be bound by these Terms of Service. If you do not agree, do not use the service.
        </p>
      </section>

      <section style={{ marginBottom: '32px' }}>
        <h2>2. Description of Service</h2>
        <p>
          Unsloppy provides a creative collaboration platform that connects customers with verified creatives across writing, design, video, and photography services.
        </p>
      </section>

      <section style={{ marginBottom: '32px' }}>
        <h2>3. User Accounts & Responsibilities</h2>
        <p>
          You are responsible for maintaining the confidentiality of your account credentials. You agree to provide accurate information and not to use the service for unlawful, abusive, or unauthorized purposes.
        </p>
      </section>

      <section style={{ marginBottom: '32px' }}>
        <h2>4. Contact Information</h2>
        <p>
          For inquiries regarding these Terms, contact: <a href="mailto:devsharmaofficial.id@gmail.com" className="text-link">devsharmaofficial.id@gmail.com</a>.
        </p>
      </section>
    </main>
  );
}
