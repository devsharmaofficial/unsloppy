import JoinContent from '@/components/join-page';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, webPageGraphSchema } from '@/lib/seo';

const DESCRIPTION =
  'For writers, photo editors, visual designers, and video editors: draft and export a creative profile around your style and small-task terms.';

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
