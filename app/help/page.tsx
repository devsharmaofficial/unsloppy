import HelpContent from '@/components/help-page';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, webPageGraphSchema } from '@/lib/seo';

const DESCRIPTION =
  'Answers about Unsloppy’s product preview, local browser storage, sample creator profiles, human-work standard, and exporting your briefs.';

export const metadata = buildPageMetadata({
  title: 'Help & our promise',
  description: DESCRIPTION,
  path: '/help',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={webPageGraphSchema({
          title: 'Help & our promise · Unsloppy',
          description: DESCRIPTION,
          path: '/help',
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Help & our promise', path: '/help' },
          ],
        })}
      />
      <HelpContent />
    </>
  );
}
