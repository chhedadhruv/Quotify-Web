import { notFound } from 'next/navigation';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { QuoteCard } from '@/components/QuoteCard';
import { StoreButtons } from '@/components/StoreButtons';
import { Container, Eyebrow } from '@/components/ui';
import { getAuthor, getAuthors, getTopics, topAuthorTopics } from '@/lib/library';
import { pageMeta } from '@/lib/metadata';
import { SITE } from '@/lib/site';
import { clip } from '@/lib/slug';

type Params = { slug: string };

// Only the authors in the library exist; anything else is a 404 rather than a runtime render.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getAuthors().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) return {};
  const first = author.quotes[0]?.content ?? '';
  return pageMeta(
    `${author.name} quotes`,
    clip(`Read ${author.count} quotes by ${author.name}, including “${first}” Save and share them with the Quotify app.`, 158),
    `/authors/${author.slug}`,
  );
}

export default async function AuthorPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) notFound();
  const topics = topAuthorTopics(author, getTopics());

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'Person', name: author.name, url: `${SITE.url}/authors/${author.slug}` },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
                { '@type': 'ListItem', position: 2, name: 'Authors', item: `${SITE.url}/authors` },
                { '@type': 'ListItem', position: 3, name: author.name, item: `${SITE.url}/authors/${author.slug}` },
              ],
            },
          ],
        }}
      />
      <Container className="pb-8 pt-12 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-secondary">
          <Link href="/authors" className="underline underline-offset-4 hover:text-text">
            Authors
          </Link>
        </nav>
        <Eyebrow>Author</Eyebrow>
        <h1 className="text-4xl sm:text-5xl">{author.name} quotes</h1>
        <p className="mt-4 text-lg text-text-secondary">
          {author.count} {author.count === 1 ? 'quote' : 'quotes'} by {author.name}.
        </p>
        {topics.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
            {topics.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/topics/${t.slug}`}
                  className="inline-block rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-semibold hover:bg-surface-muted"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>

      <Container>
        <ul className="grid gap-5 md:grid-cols-2">
          {author.quotes.map((q) => (
            <li key={q.id}>
              <QuoteCard content={q.content} author={author.name} hideAuthor />
            </li>
          ))}
        </ul>
        <div className="mt-14 rounded-[28px] bg-primary-soft px-6 py-12 text-center">
          <h2 className="text-2xl sm:text-3xl">Keep {author.name} in your pocket.</h2>
          <p className="mx-auto mt-3 max-w-xl text-text-secondary">
            Save favourites, build collections and share any quote as a picture with Quotify.
          </p>
          <div className="mt-6">
            <StoreButtons align="center" />
          </div>
        </div>
      </Container>
    </>
  );
}
