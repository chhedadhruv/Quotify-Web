import type { MetadataRoute } from 'next';
import { getAuthors, getTopics } from '@/lib/library';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

const PAGES = ['', '/features', '/topics', '/authors', '/faq', '/about', '/contact', '/credits', '/privacy', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE.updated);
  const url = (path: string) => `${SITE.url}${path}`;
  return [
    ...PAGES.map((path) => ({ url: url(path), lastModified, changeFrequency: 'monthly' as const, priority: path === '' ? 1 : 0.7 })),
    ...getTopics().map((t) => ({ url: url(`/topics/${t.slug}`), lastModified, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...getAuthors().map((a) => ({ url: url(`/authors/${a.slug}`), lastModified, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ];
}
