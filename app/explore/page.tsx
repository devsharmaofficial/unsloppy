import { Suspense } from 'react';
import Explore from '@/components/explore';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, exploreCollectionSchema } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Find a creative',
  description:
    'Browse published creative profiles across writing, photo editing, design, and video.',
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
