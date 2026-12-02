import HomeContent from '@/components/home-content';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, DEFAULT_DESCRIPTION, homeGraphSchema } from '@/lib/seo';

export const metadata = buildPageMetadata({
  description: DEFAULT_DESCRIPTION,
  path: '/',
  keywords: [
    'creative marketplace',
    'human writers',
    'photo editor',
    'visual designer',
    'video editor',
    'small creative tasks',
    'creative brief builder',
  ],
});

export default function Home() {
  return (
    <>
      <JsonLd data={homeGraphSchema()} />
      <HomeContent />
    </>
  );
}
