import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mindmagnificence.com';
  
  const routes = [
    '',
    '/about',
    '/services',
    '/services/individual-therapy',
    '/services/couples-counseling',
    '/services/anxiety-stress',
    '/services/depression-support',
    '/faq',
    '/blog',
    '/contact'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return routes;
}
