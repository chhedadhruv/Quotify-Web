import Link from 'next/link';
import { Container, PageHero, Prose } from '@/components/ui';
import { pageMeta } from '@/lib/metadata';

export const metadata = pageMeta(
  'Quote sources and licences',
  'Where Quotify’s quotes come from: Wikiquote under CC BY-SA 3.0, plus the collection the app first shipped with.',
  '/credits',
);

export default function CreditsPage() {
  return (
    <>
      <PageHero eyebrow="Credits" title="Quote sources and licences" />
      <Container>
        <Prose>
          <h2>Wikiquote</h2>
          <p>
            Most quotes on this site and in the Quotify app come from <a href="https://en.wikiquote.org">Wikiquote</a>, written by its
            contributors and available under the{' '}
            <a href="https://creativecommons.org/licenses/by-sa/3.0/">Creative Commons Attribution-ShareAlike 3.0</a> licence. Each quote is
            credited to the author whose Wikiquote page it appears on.
          </p>
          <p>
            Because of the share-alike term, the quote collection is shared under the same licence. You may copy and adapt it if you credit
            Wikiquote and share your version under CC BY-SA 3.0. The app&apos;s code, design and name are not covered by this licence.
          </p>
          <h2>How quotes are chosen</h2>
          <ul>
            <li>Only text from a person&apos;s own page, from sections that carry their words.</li>
            <li>Sections that Wikiquote marks as disputed, misattributed, attributed-only or unsourced are left out, as are quotes about a person.</li>
            <li>Song lyrics, verse, fictional dialogue, fragments and strong language are filtered out.</li>
            <li>
              News and interview statements, narration about other people, and plain descriptive prose are filtered out, and the
              remaining lines are ranked by how quotable they read. This is automatic, so a few weaker lines can still get through.
            </li>
            <li>Topics are assigned automatically from keywords, so a few quotes may not fit their topic perfectly.</li>
          </ul>
          <h2>Original collection</h2>
          <p>
            The first quotes in Quotify came from the{' '}
            <a href="https://github.com/lukePeavey/quotable">Quotable</a> collection and are included in the same library.
          </p>
          <h2>Accuracy</h2>
          <p>
            Tracing who first said something is hard, and mistakes can still occur. If you find one, <Link href="/contact">tell us</Link> and we
            will correct it.
          </p>
        </Prose>
      </Container>
    </>
  );
}
