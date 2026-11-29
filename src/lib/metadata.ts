import type { Metadata } from 'next';
import { OG_IMAGE, SITE } from './site';

/**
 * Per-page metadata with its own title, description, canonical URL and social tags. Next replaces
 * the parent's `openGraph` and `twitter` objects rather than merging them, so the share image has to
 * be set here as well as in the root layout.
 */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = `${SITE.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE.name, type: 'website', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}
