import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://jardineasiapasific.asia/sitemap.xml',
    host: 'https://jardineasiapasific.asia',
  };
}
