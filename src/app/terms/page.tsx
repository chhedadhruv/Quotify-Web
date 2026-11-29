import Link from 'next/link';
import { Container, PageHero, Prose } from '@/components/ui';
import { pageMeta } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = pageMeta(
  'Terms of use',
  'The terms for using the Quotify app and website: personal use, quote licences, no warranty and how to contact us.',
  '/terms',
);

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use" lead={`Last updated ${SITE.updated}.`} />
      <Container>
        <Prose>
          <p>By using the Quotify app or this website you agree to these terms. If you do not agree, please do not use them.</p>

          <h2>Using Quotify</h2>
          <p>
            Quotify is free to use for personal, non-commercial purposes. Please do not misuse the app or website, attempt to disrupt them, or use
            them in a way that breaks the law.
          </p>

          <h2>Quotes and licences</h2>
          <p>
            Most quotes come from Wikiquote and are available under CC BY-SA 3.0. You can reuse them under that licence, which requires credit and
            sharing under the same terms. Details are on the <Link href="/credits">Quote sources</Link> page. The Quotify name, app design and code
            are not covered by that licence and may not be copied without permission.
          </p>
          <p>
            Quotes you share as text or images are shared with a short credit to the author. When you share them publicly, please keep the author
            credited.
          </p>

          <h2>Accuracy</h2>
          <p>
            Quotes and their attributions are provided for inspiration and information. We take care, but cannot promise that every quote is
            correct or correctly attributed. Please check a quote before you rely on it, for example in published work.
          </p>

          <h2>No warranty</h2>
          <p>
            The app and website are provided &ldquo;as is&rdquo;, without warranties of any kind. To the fullest extent the law allows, we are not
            liable for any loss arising from using them.
          </p>

          <h2>Changes</h2>
          <p>
            We may update these terms. The date at the top shows the latest version. Continuing to use Quotify after a change means you accept the
            updated terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </Prose>
      </Container>
    </>
  );
}
