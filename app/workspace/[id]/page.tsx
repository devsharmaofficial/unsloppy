import type { Metadata } from 'next';
import ProjectDetail from '@/components/project-detail';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return buildPageMetadata({
    title: 'Brief detail',
    description: 'View and manage your creative brief in Unsloppy.',
    path: `/workspace/${id}`,
    noindex: true,
  });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProjectDetail id={id} />;
}
