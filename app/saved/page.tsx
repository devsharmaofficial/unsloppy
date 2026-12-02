import SavedContent from '@/components/saved-page';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Saved creatives',
  description: 'Your saved creative profiles on Unsloppy.',
  path: '/saved',
  noindex: true,
});

export default function Page() {
  return <SavedContent />;
}
