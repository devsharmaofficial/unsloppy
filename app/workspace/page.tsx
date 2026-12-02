import WorkspaceContent from '@/components/workspace-page';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'My space',
  description: 'Manage your creative briefs, drafts, and notes in your Unsloppy workspace.',
  path: '/workspace',
  noindex: true,
});

export default function Page() {
  return <WorkspaceContent />;
}
