import Link from 'next/link';
import { StoreButtons } from '@/components/StoreButtons';
import { Container, PageHero, Prose } from '@/components/ui';
import { getStats } from '@/lib/library';
import { pageMeta } from '@/lib/metadata';
import { SITE, SOCIAL } from '@/lib/site';

export const metadata = pageMeta(
  'About',
  'Quotify is a free, private quote app made by Dhruv Chheda. Learn what it is and how it is built.',
  '/about',
);

export default function AboutPage() {
  const stats = getStats();
  return (
    <>
      <PageHero eyebrow="About" title="A small app with a simple idea" />
      <Container>
        <Prose>
          <p>
            Quotify is a quote app made by <a href={SOCIAL.linkedin}>Dhruv Chheda</a>. The idea is simple: one good line each day, easy to keep and
            easy to share, without accounts, ads or noise.
          </p>
          <h2>What is inside</h2>
          <p>
            The library holds {stats.quotes.toLocaleString('en-US')} quotes from {stats.authors.toLocaleString('en-US')} authors across{' '}
            {stats.topics} topics. Most come from <Link href="/credits">Wikiquote</Link>. Everything is stored in the app, so it works offline
            and nothing about how you use it leaves your phone.
          </p>
          <h2>How it is built</h2>
          <p>
            The app is built with React Native and Expo for both Android and iPhone. The quotes are packed into a small database on the phone,
            so searching is instant. This website is built from the same library.
          </p>
          <h2>Get in touch</h2>
          <p>
            Found a wrong attribution, or have an idea? Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or see the{' '}
            <Link href="/contact">contact page</Link>.
          </p>
        </Prose>
        <div className="mt-12">
          <StoreButtons />
        </div>
      </Container>
    </>
  );
}
