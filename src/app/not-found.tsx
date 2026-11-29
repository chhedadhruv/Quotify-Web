import Link from 'next/link';
import { Container } from '@/components/ui';
import { pageMeta } from '@/lib/metadata';

export const metadata = { ...pageMeta('Page not found', 'This page does not exist.', '/404'), robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="quote-text text-2xl text-text-secondary">
        &ldquo;Not all those who wander are lost.&rdquo;
      </p>
      <h1 className="mt-6 text-4xl">We could not find that page.</h1>
      <p className="mt-4 text-text-secondary">It may have moved, or the link may be mistyped.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-primary px-6 py-3 font-bold text-on-primary">
          Go home
        </Link>
        <Link href="/topics" className="rounded-full border border-border bg-surface px-6 py-3 font-bold">
          Browse topics
        </Link>
      </div>
    </Container>
  );
}
