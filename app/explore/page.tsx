import { Suspense } from 'react';
import Explore from '@/components/explore';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, exploreCollectionSchema } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Find your person',
  description:
    'Browse sample creative profiles across writing, photo editing, visual design, and short video. Filter by craft, style, and illustrative task price.',
  path: '/explore',
});

export default function Page() {
  return (
    <>
      <JsonLd data={exploreCollectionSchema()} />
      <Suspense
        fallback={
          <main id="main" className="container page-loading">
            Finding your people…
          </main>
        }
      >
        <Explore />
      </Suspense>
    </>
  );
}
