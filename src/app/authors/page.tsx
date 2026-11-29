import Link from 'next/link';
import { Container, PageHero } from '@/components/ui';
import { getAuthors, groupAuthorsByLetter } from '@/lib/library';
import { pageMeta } from '@/lib/metadata';

export const metadata = pageMeta(
  'Quote authors A to Z',
  'Browse famous quote authors from A to Z. Read their best quotes, then save and share them with the Quotify app.',
  '/authors',
);

export default function AuthorsPage() {
  const authors = getAuthors();
  const groups = groupAuthorsByLetter(authors);

  return (
    <>
      <PageHero
        eyebrow="Authors"
        title="Quote authors, A to Z"
        lead={`${authors.length.toLocaleString('en-US')} authors with ten or more quotes. Many more are in the app.`}
      />
      <Container>
        <nav aria-label="Jump to letter" className="mb-10 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.letter}
              href={`#letter-${g.letter}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-sm font-bold hover:bg-surface-muted"
            >
              {g.letter}
            </a>
          ))}
        </nav>
        <div className="space-y-10">
          {groups.map((g) => (
            <section key={g.letter} id={`letter-${g.letter}`} className="scroll-mt-24">
              <h2 className="mb-4 text-2xl">{g.letter}</h2>
              <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                {g.authors.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/authors/${a.slug}`} className="flex items-baseline justify-between gap-3 py-1 hover:text-primary-text">
                      <span className="font-semibold">{a.name}</span>
                      <span className="text-sm text-text-secondary">{a.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
