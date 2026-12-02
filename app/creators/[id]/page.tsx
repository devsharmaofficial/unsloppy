import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { creators, findCreator, categoryName } from '@/lib/marketplace';
import Profile from '@/components/profile';
import { JsonLd } from '@/components/json-ld';
import { buildPageMetadata, creatorProfileSchema } from '@/lib/seo';

export function generateStaticParams() {
  return creators.map((creator) => ({ id: creator.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const creator = findCreator(id);
  if (!creator) {
    return buildPageMetadata({
      title: 'Creator not found',
      description: 'Explore sample creative profiles on Unsloppy.',
      path: `/creators/${id}`,
      noindex: true,
    });
  }

  return buildPageMetadata({
    title: `${creator.name} — ${creator.role}`,
    description: `${creator.line} ${creator.deliverable} Sample ${categoryName(creator.category).toLowerCase()} profile starting at $${creator.price} USD.`,
    path: `/creators/${creator.id}`,
  });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const creator = findCreator(id);
  if (!creator) notFound();

  return (
    <>
      <JsonLd data={creatorProfileSchema(creator)} />
      <Profile creator={creator} />
    </>
  );
}
