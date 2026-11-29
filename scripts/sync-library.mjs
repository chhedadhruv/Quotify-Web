// Builds src/data/site-library.json from the Quotify app's canonical quote library.
//
// Usage: npm run library:sync -- [path/to/library.json]
// Default input: ../Quotify/data/library/library.json (the app repo checked out next to this one).
//
// The site only publishes pages for authors with MIN_AUTHOR_QUOTES or more quotes, so every page has
// real content. The full library (50,000 quotes, 8,000+ authors) stays in the app.
//
// Quote text comes from Wikiquote and is CC BY-SA 3.0; see /credits.
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const input = process.argv[2] ?? join(root, '..', 'Quotify', 'data', 'library', 'library.json');
const output = join(root, 'src', 'data', 'site-library.json');

const MIN_AUTHOR_QUOTES = 10;
const FEATURED_COUNT = 366;
const CATCH_ALL = 'Famous Quotes';

const library = JSON.parse(readFileSync(input, 'utf8'));
const slugify = (text) =>
  text.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const perAuthor = new Array(library.authors.length).fill(0);
for (const q of library.quotes) perAuthor[q[2]]++;

// Stable pseudo-random order, so rebuilding gives the same picks.
const hash = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
};

const tagSlugs = library.tags.map(slugify);
const tagCounts = new Array(library.tags.length).fill(0);
for (const q of library.quotes) q[3].forEach((t) => tagCounts[t]++);

const authors = [];
const authorOf = new Map();
library.authors.forEach(([name, slug], index) => {
  if (perAuthor[index] >= MIN_AUTHOR_QUOTES) {
    authorOf.set(index, authors.length);
    authors.push({ name, slug, count: perAuthor[index], quotes: [] });
  }
});

for (const [id, content, authorIdx, tagIdx] of library.quotes) {
  const target = authorOf.get(authorIdx);
  if (target !== undefined) authors[target].quotes.push([id, content, tagIdx.map((t) => tagSlugs[t])]);
}
authors.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

// Quotes for the daily-quote widget: readable length, a real topic, spread over many authors.
const pool = [];
for (const author of authors) {
  for (const [id, content, tags] of author.quotes) {
    const topical = tags.some((t) => t !== slugify(CATCH_ALL));
    if (content.length >= 60 && content.length <= 180 && topical) pool.push({ id, content, author: author.name, slug: author.slug });
  }
}
const featured = [];
const used = new Map();
for (const q of pool.sort((a, b) => hash(a.id) - hash(b.id))) {
  if ((used.get(q.slug) ?? 0) >= 2) continue; // at most two per author
  used.set(q.slug, (used.get(q.slug) ?? 0) + 1);
  featured.push(q);
  if (featured.length === FEATURED_COUNT) break;
}

const data = {
  generated: new Date().toISOString().slice(0, 10),
  stats: { quotes: library.quotes.length, authors: library.authors.length, topics: library.tags.length },
  tags: library.tags.map((name, i) => ({ name, slug: tagSlugs[i], count: tagCounts[i] })).sort((a, b) => b.count - a.count),
  authors,
  featured,
};

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, JSON.stringify(data));
const mb = (statSync(output).size / 1024 / 1024).toFixed(1);
console.log(
  `wrote ${output}: ${authors.length} authors (of ${library.authors.length}), ${data.tags.length} topics, ${featured.length} featured, ${mb} MB`,
);
