import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { QuoteCard } from '@/components/QuoteCard';
import { StoreButtons } from '@/components/StoreButtons';
import { Container, Eyebrow } from '@/components/ui';
import { getTopic, getTopicQuotes, getTopics } from '@/lib/library';
import { pageMeta } from '@/lib/metadata';
import { SITE } from '@/lib/site';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getTopics().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  const name = topic.name.toLowerCase();
  return pageMeta(
    `${topic.name} quotes`,
    `A selection of ${name} quotes from famous authors, out of ${topic.count.toLocaleString('en-US')} in the Quotify app. Read them here, then save and share your favourites.`,
    `/topics/${topic.slug}`,
  );
}

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();
  const quotes = getTopicQuotes(slug);
  const others = getTopics()
    .filter((t) => t.slug !== slug && t.slug !== 'famous-quotes')
    .slice(0, 12);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
            { '@type': 'ListItem', position: 2, name: 'Topics', item: `${SITE.url}/topics` },
            { '@type': 'ListItem', position: 3, name: topic.name, item: `${SITE.url}/topics/${topic.slug}` },
          ],
        }}
      />
      <Container className="pb-8 pt-12 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-secondary">
          <Link href="/topics" className="underline underline-offset-4 hover:text-text">
            Topics
          </Link>
        </nav>
        <Eyebrow>Topic</Eyebrow>
        <h1 className="text-4xl sm:text-5xl">{topic.name} quotes</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-secondary">
          A selection of {quotes.length} from {topic.count.toLocaleString('en-US')} {topic.name.toLowerCase()} quotes in the app, spread across
          many authors.
        </p>
      </Container>

      <Container>
        <ul className="grid gap-5 md:grid-cols-2">
          {quotes.map((q) => (
            <li key={q.id}>
              <QuoteCard content={q.content} author={q.author} authorSlug={q.authorSlug} />
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <h2 className="text-2xl">More topics</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/topics/${t.slug}`}
                  className="inline-block rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold hover:bg-surface-muted"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 rounded-[28px] bg-primary-soft px-6 py-12 text-center">
          <h2 className="text-2xl sm:text-3xl">All {topic.count.toLocaleString('en-US')} are in the app.</h2>
          <p className="mx-auto mt-3 max-w-xl text-text-secondary">Filter your daily quote to {topic.name.toLowerCase()} and save what you love.</p>
          <div className="mt-6">
            <StoreButtons align="center" />
          </div>
        </div>
      </Container>
    </>
  );
}
