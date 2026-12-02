import type { Metadata } from 'next';
import { categories, creators, type Creator, categoryName } from './marketplace';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://unsloppy.vercel.app';

export const SITE_NAME = 'Unsloppy';
export const SITE_CONTACT_EMAIL = 'devsharmaofficial.id@gmail.com';
export const DEFAULT_TITLE = 'Unsloppy — Small Creative Tasks With a Human Touch';
export const DEFAULT_DESCRIPTION =
  'Find a writer, photo editor, visual designer, or video editor for small creative tasks. Share a rough brief and get work that feels like you.';

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Unsloppy — Made human. Made yours. Creative tasks across Words, Photos, Design, and Video.',
};

type PageMetaInput = {
  title?: string;
  description: string;
  path: string;
  noindex?: boolean;
  keywords?: string[];
};

/** Build consistent Next.js page metadata with canonical, Open Graph, and Twitter tags. */
export function buildPageMetadata({
  title,
  description,
  path,
  noindex = false,
  keywords,
}: PageMetaInput): Metadata {
  const canonical = path === '/' ? '/' : path;
  const fullTitle = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;

  return {
    ...(title ? { title } : {}),
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical,
    },
    ...(noindex
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: {
              index: false,
              follow: false,
            },
          },
        }
      : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: 'website',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export function absoluteUrl(path: string): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.png`,
      width: 2048,
      height: 2048,
    },
    email: SITE_CONTACT_EMAIL,
    description: DEFAULT_DESCRIPTION,
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: DEFAULT_DESCRIPTION,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  };
}

export function homeGraphSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      websiteNode(),
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en',
      },
      {
        '@type': 'WebApplication',
        '@id': `${SITE_URL}/#app`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Web',
        browserRequirements: 'Requires a modern web browser with JavaScript enabled.',
        description:
          'Interactive creative brief builder and sample creator discovery preview for writing, photo editing, visual design, and short video tasks.',
        publisher: { '@id': `${SITE_URL}/#organization` },
        featureList: [
          'Guided creative brief builder for writing, photos, design, and video',
          'Creator style discovery across Words, Photos, Design, and Video',
          'Local browser workspace for saving, noting, and exporting briefs',
        ],
      },
      {
        '@type': 'VideoObject',
        name: 'Meet the Unsloppy Companion',
        description:
          'Animated showcase of Unsloppy for small creative tasks across writing, photo editing, visual design, and short video.',
        thumbnailUrl: [`${SITE_URL}/video/companion-hype-poster.jpg`],
        contentUrl: `${SITE_URL}/video/companion-hype-1080p.mp4`,
        uploadDate: '2026-11-30T00:00:00Z',
        creator: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageGraphSchema({
  title,
  description,
  path,
  breadcrumbs,
  type = 'WebPage',
}: {
  title: string;
  description: string;
  path: string;
  breadcrumbs: { name: string; path: string }[];
  type?: 'WebPage' | 'AboutPage' | 'ContactPage';
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type,
        '@id': `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name: title,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: 'en',
      },
      breadcrumbSchema(breadcrumbs),
    ],
  };
}

export function exploreCollectionSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/explore#webpage`,
        url: `${SITE_URL}/explore`,
        name: 'Find your person · Unsloppy',
        description:
          'Browse sample creative profiles across writing, photo editing, visual design, and short video editing.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: 'en',
        mainEntity: {
          '@type': 'ItemList',
          name: 'Sample Creative Profiles',
          numberOfItems: creators.length,
          itemListElement: creators.map((creator, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${SITE_URL}/creators/${creator.id}`,
            name: `${creator.name} — ${creator.role}`,
          })),
        },
      },
      {
        '@type': 'ItemList',
        name: 'Creative Task Categories',
        numberOfItems: categories.length,
        itemListElement: categories.map((category, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}/explore?category=${category.id}`,
          name: `${category.name}: ${category.title}`,
        })),
      },
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Find your person', path: '/explore' },
      ]),
    ],
  };
}

export function creatorProfileSchema(creator: Creator) {
  const url = `${SITE_URL}/creators/${creator.id}`;
  const categoryLabel = categoryName(creator.category);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profilepage`,
        url,
        name: `${creator.name} — ${creator.role} · ${SITE_NAME}`,
        description: `${creator.line} ${creator.deliverable}`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: 'en',
        mainEntity: {
          '@type': 'Person',
          '@id': `${url}#person`,
          name: creator.name,
          jobTitle: creator.role,
          description: `${creator.bio} (Sample creator profile preview on Unsloppy.)`,
          knowsLanguage: creator.languages,
          url,
          makesOffer: {
            '@type': 'Offer',
            price: creator.price,
            priceCurrency: 'USD',
            url: `${SITE_URL}/start?creator=${creator.id}&category=${creator.category}`,
            itemOffered: {
              '@type': 'Service',
              name: `${categoryLabel} task with ${creator.name}`,
              serviceType: categoryLabel,
              description: creator.deliverable,
            },
          },
        },
      },
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Find your person', path: '/explore' },
        { name: creator.name, path: `/creators/${creator.id}` },
      ]),
    ],
  };
}
