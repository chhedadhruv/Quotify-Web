import { Mail } from 'lucide-react';
import Link from 'next/link';
import { Container, PageHero, Prose } from '@/components/ui';
import { pageMeta } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = pageMeta(
  'Contact',
  'Email Quotify for support, feedback, or to report a wrong quote or attribution.',
  '/contact',
);

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Say hello" lead="Questions, feedback or a quote that needs fixing? Write to us." />
      <Container>
        <a
          href={`mailto:${SITE.email}`}
          className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 font-bold text-on-primary shadow-card hover:opacity-90"
        >
          <Mail size={18} aria-hidden />
          {SITE.email}
        </a>
        <div className="mt-10">
          <Prose>
            <h2>Report a wrong quote</h2>
            <p>
              Please include the quote text, who it is credited to, and what you think is wrong. A link to a source helps a lot. Quotes come from{' '}
              <Link href="/credits">Wikiquote</Link>, so fixes may also be best made there.
            </p>
            <h2>App support</h2>
            <p>
              Tell us your phone model, whether it is Android or iPhone, and the app version (Settings, then About).
            </p>
          </Prose>
        </div>
      </Container>
    </>
  );
}
