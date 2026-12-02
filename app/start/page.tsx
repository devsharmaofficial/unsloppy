import { Suspense } from 'react';
import BriefBuilder from '@/components/brief-builder';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, webPageGraphSchema } from '@/lib/seo';

const DESCRIPTION =
  'Create a guided creative brief for writing, photo editing, visual design, or short video tasks in a few simple steps.';

export const metadata = buildPageMetadata({
  title: 'Start a little thing',
  description: DESCRIPTION,
  path: '/start',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageGraphSchema({
          title: 'Start a little thing · Unsloppy',
          description: DESCRIPTION,
          path: '/start',
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Start a little thing', path: '/start' },
          ],
        })}
      />
      <Suspense
        fallback={
          <main id="main" className="page-loading">
            Opening your brief…
          </main>
        }
      >
        <BriefBuilder />
      </Suspense>
    </>
  );
}
