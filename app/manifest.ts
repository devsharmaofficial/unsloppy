import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Unsloppy — Small Creative Tasks With a Human Touch',
    short_name: 'Unsloppy',
    description:
      'Find a human writer, photo editor, visual designer, or video editor for small creative tasks.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8f6f0',
    theme_color: '#d83d27',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/logo-120.png',
        sizes: '120x120',
        type: 'image/png',
      },
    ],
  };
}
