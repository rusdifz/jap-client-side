import type { MetadataRoute } from 'next';

const SITE_URL = 'https://jardineasiapasific.asia';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_URL}/properties`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about-us`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/article`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const apiKey = process.env.NEXT_PUBLIC_API_KEY;

  if (!baseUrl || !apiKey) {
    return staticRoutes;
  }

  const dynamicRoutes: MetadataRoute.Sitemap = [];

  try {
    const [propertiesRes, articlesRes] = await Promise.allSettled([
      fetch(`${baseUrl}/api/v1/client/properties?page=1&limit=200`, {
        headers: { 'api-key': apiKey },
        next: { revalidate: 3600 },
      }),
      fetch(`${baseUrl}/api/v1/client/article?page=1&limit=100`, {
        headers: { 'api-key': apiKey },
        next: { revalidate: 3600 },
      }),
    ]);

    if (propertiesRes.status === 'fulfilled' && propertiesRes.value.ok) {
      const json = await propertiesRes.value.json();
      const properties = Array.isArray(json?.data) ? json.data : [];
      for (const prop of properties) {
        if (prop?.slug) {
          dynamicRoutes.push({
            url: `${SITE_URL}/properties/${prop.slug}`,
            lastModified: prop.updated_at ? new Date(prop.updated_at) : new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
          });
        }
      }
    }

    if (articlesRes.status === 'fulfilled' && articlesRes.value.ok) {
      const json = await articlesRes.value.json();
      const articles = Array.isArray(json?.data) ? json.data : [];
      for (const article of articles) {
        if (article?.slug) {
          dynamicRoutes.push({
            url: `${SITE_URL}/article/${article.slug}`,
            lastModified: article.updated_at
              ? new Date(article.updated_at)
              : new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
          });
        }
      }
    }
  } catch (error) {
    console.error('Failed to generate dynamic sitemap routes:', error);
  }

  return [...staticRoutes, ...dynamicRoutes];
}
