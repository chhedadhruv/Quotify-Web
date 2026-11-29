import Link from 'next/link';
import { Container, PageHero } from '@/components/ui';
import { getTopics } from '@/lib/library';
import { pageMeta } from '@/lib/metadata';

export const metadata = pageMeta(
  'Quote topics',
  'Browse quotes by topic: love, life, wisdom, courage, hope, friendship and more. Read a selection here, or get them all in the Quotify app.',
  '/topics',
);

export default function TopicsPage() {
  const topics = getTopics();

  return (
    <>
      <PageHero eyebrow="Topics" title="Quotes by topic" lead="Pick a theme to read a selection from many authors. The app has them all. Topics are assigned automatically, so a few quotes may not fit perfectly." />
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/topics/${t.slug}`}
                className="flex items-center justify-between gap-4 rounded-card border border-border bg-surface p-5 shadow-card transition hover:bg-surface-muted"
              >
                <span className="font-serif text-xl font-bold">{t.name}</span>
                <span className="text-sm text-text-secondary">{t.count.toLocaleString('en-US')}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
