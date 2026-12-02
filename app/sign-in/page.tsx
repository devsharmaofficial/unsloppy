import SignInContent from '@/components/sign-in-page';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Sign in',
  description: 'Sign in to your Unsloppy workspace.',
  path: '/sign-in',
  noindex: true,
});

export default function SignInPage() {
  return <SignInContent />;
}
