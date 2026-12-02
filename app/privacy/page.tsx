import Link from '@/components/native-link';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, webPageGraphSchema } from '@/lib/seo';

const DESCRIPTION = 'Unsloppy Privacy Policy and User Data Handling';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: DESCRIPTION,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={webPageGraphSchema({
          title: 'Privacy Policy · Unsloppy',
          description: DESCRIPTION,
          path: '/privacy',
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy' },
          ],
        })}
      />
      <main id="main" className="container" style={{ padding: '60px 20px', maxWidth: '860px', margin: '0 auto', lineHeight: '1.8' }}>
        <span className="eyebrow">LEGAL & PRIVACY</span>
        <h1 style={{ fontSize: '42px', margin: '15px 0 25px' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '30px' }}>Last updated: November 30, 2026</p>

        <section style={{ marginBottom: '32px' }}>
          <h2>1. Introduction</h2>
          <p>
            Welcome to Unsloppy (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). We respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your data when you use our service, available at <Link href="/" className="text-link">unsloppy.vercel.app</Link>.
          </p>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2>2. Information We Collect</h2>
          <p>When you create an account or sign in to Unsloppy, we collect:</p>
          <ul style={{ paddingLeft: '24px', margin: '12px 0' }}>
            <li><strong>Account Information:</strong> Your name, email address, profile picture (avatar), and role selection (customer or creator).</li>
            <li><strong>Google OAuth Data:</strong> When you choose to sign in with Google, we receive your basic Google profile information (name, email address, profile photo, and unique identifier) in accordance with the permissions you grant.</li>
            <li><strong>User Content:</strong> Project briefs, messages, and task notes created within your workspace.</li>
          </ul>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2>3. How We Use Your Information</h2>
          <p>We use the collected information solely to:</p>
          <ul style={{ paddingLeft: '24px', margin: '12px 0' }}>
            <li>Authenticate your identity and provide secure access to your account and workspace.</li>
            <li>Display your profile information within your private dashboard.</li>
            <li>Facilitate communication between customers and creative collaborators.</li>
            <li>Ensure service integrity, prevent abuse, and provide customer support.</li>
          </ul>
          <p>
            We do not sell, rent, or monetize your personal information or Google account data to third parties.
          </p>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2>4. Data Storage and Security</h2>
          <p>
            Your account credentials, authentication sessions, and project details are encrypted in transit using industry-standard HTTPS/TLS protocols and stored securely. We maintain appropriate administrative and technical safeguards to protect your personal information against unauthorized access, alteration, or disclosure.
          </p>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2>5. Your Rights & Data Deletion</h2>
          <p>
            You have the right to access, update, or request the deletion of your personal data at any time. If you wish to delete your account and associated project data, please contact us at <a href="mailto:devsharmaofficial.id@gmail.com" className="text-link">devsharmaofficial.id@gmail.com</a>.
          </p>
        </section>

        <section style={{ marginBottom: '32px' }}>
          <h2>6. Contact Us</h2>
          <p>
            If you have any questions or concerns regarding this Privacy Policy or our data practices, please contact us at:
          </p>
          <p style={{ marginTop: '8px' }}>
            <strong>Email:</strong> <a href="mailto:devsharmaofficial.id@gmail.com" className="text-link">devsharmaofficial.id@gmail.com</a><br />
            <strong>Website:</strong> <a href="https://unsloppy.vercel.app" className="text-link">https://unsloppy.vercel.app</a>
          </p>
        </section>
      </main>
    </>
  );
}
