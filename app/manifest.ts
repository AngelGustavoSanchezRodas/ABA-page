import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'Triple A',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    theme_color: '#FFFBF7',
    background_color: '#FFFBF7',
    icons: [
      {
        src: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
  };
}
