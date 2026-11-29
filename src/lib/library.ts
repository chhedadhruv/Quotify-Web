import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Server-side access to the quote library (src/data/site-library.json, built by
// scripts/sync-library.mjs). Read with fs instead of imported, so the 3.5 MB file never goes through
// the TypeScript compiler or the client bundle. Only server components and static params use it.

export type AuthorQuote = { id: string; content: string; tags: string[] };

export type Author = { name: string; slug: string; count: number; quotes: AuthorQuote[] };

export type Topic = { name: string; slug: string; count: number };

export type Featured = { id: string; content: string; author: string; slug: string };

export type TopicQuote = { id: string; content: string; author: string; authorSlug: string };

type SiteLibrary = {
  generated: string;
  stats: { quotes: number; authors: number; topics: number };
  tags: Topic[];
  authors: Author[];
  featured: Featured[];
};

/** The file's compact form: each quote is `[id, content, topicSlugs]`. */
type RawLibrary = Omit<SiteLibrary, 'authors'> & {
  authors: (Omit<Author, 'quotes'> & { quotes: [string, string, string[]][] })[];
};

let cached: SiteLibrary | null = null;

function load(): SiteLibrary {
  if (!cached) {
    const raw = JSON.parse(readFileSync(join(process.cwd(), 'src', 'data', 'site-library.json'), 'utf8')) as RawLibrary;
    cached = {
      ...raw,
      authors: raw.authors.map((author) => ({
        ...author,
        quotes: author.quotes.map(([id, content, tags]) => ({ id, content, tags })),
      })),
    };
  }
  return cached;
}

export const getStats = () => load().stats;

export const getTopics = () => load().tags;

export const getTopic = (slug: string) => load().tags.find((t) => t.slug === slug);

export const getAuthors = () => load().authors;

export const getAuthor = (slug: string) => load().authors.find((a) => a.slug === slug);

export const getFeatured = () => load().featured;

/** Stable pseudo-random order, so a rebuild gives the same pages. */
export function stableHash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

/**
 * A readable selection of quotes for a topic page. Quotes in a topic range from a few to thousands,
 * so the page shows a fixed number, taken in a stable shuffled order and spread over authors (at
 * most three per author) rather than the first author alphabetically.
 */
export function getTopicQuotes(slug: string, limit = 60): TopicQuote[] {
  const matches: TopicQuote[] = [];
  for (const author of load().authors) {
    for (const q of author.quotes) {
      if (q.tags.includes(slug)) matches.push({ id: q.id, content: q.content, author: author.name, authorSlug: author.slug });
    }
  }
  const perAuthor = new Map<string, number>();
  const picked: TopicQuote[] = [];
  for (const q of matches.sort((a, b) => stableHash(a.id) - stableHash(b.id))) {
    const seen = perAuthor.get(q.authorSlug) ?? 0;
    if (seen >= 3) continue;
    perAuthor.set(q.authorSlug, seen + 1);
    picked.push(q);
    if (picked.length === limit) break;
  }
  return picked;
}

/** Authors grouped by the first letter of their name, A to Z, for the index page. */
export function groupAuthorsByLetter(authors: Author[]): { letter: string; authors: Author[] }[] {
  const groups = new Map<string, Author[]>();
  for (const author of authors) {
    const first = author.name.normalize('NFKD').replace(/[^A-Za-z]/g, '').charAt(0).toUpperCase() || '#';
    groups.set(first, [...(groups.get(first) ?? []), author]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => (a === '#' ? 1 : b === '#' ? -1 : a.localeCompare(b)))
    .map(([letter, list]) => ({ letter, authors: list.sort((a, b) => a.name.localeCompare(b.name)) }));
}

/** Related topics for an author: the tags their quotes use most. */
export function topAuthorTopics(author: Author, topics: Topic[], limit = 4): Topic[] {
  const counts = new Map<string, number>();
  for (const q of author.quotes) for (const t of q.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .flatMap(([slug]) => topics.filter((t) => t.slug === slug && t.slug !== 'famous-quotes'))
    .slice(0, limit);
}
