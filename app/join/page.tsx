import JoinContent from '@/components/creator-waitlist';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, webPageGraphSchema } from '@/lib/seo';

const DESCRIPTION =
  'Join the Unsloppy creator waitlist. Share your craft and email to hear when creator spots open.';

export const metadata = buildPageMetadata({
  title: 'For creators',
  description: DESCRIPTION,
  path: '/join',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageGraphSchema({
          title: 'For creators · Unsloppy',
          description: DESCRIPTION,
          path: '/join',
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'For creators', path: '/join' },
          ],
        })}
      />
      <JoinContent />
    </>
  );
}
