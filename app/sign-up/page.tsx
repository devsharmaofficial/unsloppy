import SignUpContent from '@/components/sign-up-page';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Create account',
  description: 'Create an Unsloppy account to manage your creative briefs.',
  path: '/sign-up',
  noindex: true,
});

export default function SignUpPage() {
  return <SignUpContent />;
}
