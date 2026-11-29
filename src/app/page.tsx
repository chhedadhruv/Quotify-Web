import { Bell, Heart, Image as ImageIcon, LayoutGrid, Moon, Search, WifiOff } from 'lucide-react';
import Link from 'next/link';
import { DailyQuote } from '@/components/DailyQuote';
import { JsonLd } from '@/components/JsonLd';
import { StoreButtons } from '@/components/StoreButtons';
import { Container, Eyebrow } from '@/components/ui';
import { getAuthors, getFeatured, getStats, getTopics } from '@/lib/library';
import { SITE, STORE_LINKS } from '@/lib/site';

const HIGHLIGHTS = [
  { icon: Search, title: 'Search 50,000 quotes', body: 'Find a line by a word, an author or a topic. Results appear as you type.' },
  { icon: Heart, title: 'Save and organise', body: 'Keep favourites and group them into collections like Morning or Motivation.' },
  { icon: ImageIcon, title: 'Share as a picture', body: 'Turn any quote into a styled card in six looks, ready for your story or chat.' },
  { icon: Bell, title: 'A daily reminder', body: 'Pick a time and get that day’s quote, the same one the app and widget show.' },
  { icon: LayoutGrid, title: 'Home-screen widget', body: 'Your quote of the day on your home screen, updated daily without opening the app.' },
  { icon: WifiOff, title: 'Private and offline', body: 'No account, no ads, no tracking. Every quote is inside the app.' },
  { icon: Moon, title: 'Light and dark', body: 'Follows your phone, or choose. Easy on the eyes at any hour.' },
] as const;

export default function HomePage() {
  const stats = getStats();
  const topics = getTopics()
    .filter((t) => t.slug !== 'famous-quotes')
    .slice(0, 14);
  const authors = getAuthors().slice(0, 14);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'MobileApplication',
          name: SITE.name,
          description: SITE.description,
          applicationCategory: 'LifestyleApplication',
          operatingSystem: 'Android, iOS',
          url: SITE.url,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          downloadUrl: [STORE_LINKS.play, STORE_LINKS.appStore],
          author: { '@type': 'Person', name: 'Dhruv Chheda' },
        }}
      />
      <JsonLd
        data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url, description: SITE.description }}
      />

      <Container className="grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Eyebrow>Free for Android and iPhone</Eyebrow>
          <h1 className="text-5xl leading-[1.05] sm:text-6xl">A quote for every day.</h1>
          <p className="mt-6 max-w-xl text-lg text-text-secondary">
            Start each day with a line worth keeping. Search {stats.quotes.toLocaleString('en-US')} quotes from{' '}
            {stats.authors.toLocaleString('en-US')} authors, save the ones you love, and share them as beautiful cards.
          </p>
          <div className="mt-8">
            <StoreButtons />
          </div>
        </div>
        <DailyQuote quotes={getFeatured().slice(0, 120)} />
      </Container>

      <Container className="py-16">
        <Eyebrow>What you get</Eyebrow>
        <h2 className="max-w-2xl text-3xl sm:text-4xl">Everything for your daily dose, nothing in the way.</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-card border border-border bg-surface p-6 shadow-card">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary-text">
                <Icon size={22} aria-hidden />
              </span>
              <h3 className="mt-4 font-sans text-lg font-bold">{title}</h3>
              <p className="mt-2 text-text-secondary">{body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/features" className="font-semibold text-primary-text underline underline-offset-4">
            See every feature
          </Link>
        </p>
      </Container>

      <Container className="py-16">
        <Eyebrow>Explore the library</Eyebrow>
        <h2 className="max-w-2xl text-3xl sm:text-4xl">Quotes by topic and by author.</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-sans text-lg font-bold">Popular topics</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {topics.map((t) => (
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
            <p className="mt-4">
              <Link href="/topics" className="font-semibold text-primary-text underline underline-offset-4">
                All topics
              </Link>
            </p>
          </div>
          <div>
            <h3 className="font-sans text-lg font-bold">Popular authors</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {authors.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/authors/${a.slug}`}
                    className="inline-block rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold hover:bg-surface-muted"
                  >
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4">
              <Link href="/authors" className="font-semibold text-primary-text underline underline-offset-4">
                All authors
              </Link>
            </p>
          </div>
        </div>
      </Container>

      <Container className="py-16">
        <div className="rounded-[28px] bg-primary-soft px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl sm:text-4xl">Get your first quote today.</h2>
          <p className="mx-auto mt-4 max-w-xl text-text-secondary">Free, with no account and no ads.</p>
          <div className="mt-8">
            <StoreButtons align="center" />
          </div>
        </div>
      </Container>
    </>
  );
}
