import SignUpContent from '@/components/sign-up-page';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Create account',
  description: 'Create an account to manage your creative projects.',
  path: '/sign-up',
  noindex: true,
});

export default function SignUpPage() {
  return <SignUpContent />;
}
