import type { MetadataRoute } from 'next';
import { creators } from '@/lib/marketplace';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const updatedProduct = new Date('2026-12-02T00:00:00.000Z');
  const updatedLegal = new Date('2026-11-30T00:00:00.000Z');

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: updatedProduct,
    },
    {
      url: `${SITE_URL}/explore`,
      lastModified: updatedProduct,
    },
    {
      url: `${SITE_URL}/how-it-works`,
      lastModified: updatedProduct,
    },
    {
      url: `${SITE_URL}/start`,
      lastModified: updatedProduct,
    },
    {
      url: `${SITE_URL}/join`,
      lastModified: updatedProduct,
    },
    {
      url: `${SITE_URL}/help`,
      lastModified: updatedProduct,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: updatedLegal,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: updatedLegal,
    },
  ];

  const creatorRoutes: MetadataRoute.Sitemap = creators.map((creator) => ({
    url: `${SITE_URL}/creators/${creator.id}`,
    lastModified: updatedProduct,
  }));

  return [...staticRoutes, ...creatorRoutes];
}
