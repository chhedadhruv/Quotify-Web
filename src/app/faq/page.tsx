import Link from 'next/link';
import { Accordion } from '@/components/Accordion';
import { JsonLd } from '@/components/JsonLd';
import { Container, PageHero } from '@/components/ui';
import { pageMeta } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = pageMeta(
  'Frequently asked questions',
  'Answers about Quotify: is it free, does it work offline, where the quotes come from, the daily reminder, the widget and your privacy.',
  '/faq',
);

const FAQ = [
  {
    q: 'Is Quotify free?',
    a: 'Yes. Quotify is free, with no ads, no subscription and no account.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. All of the quotes are stored inside the app, so you can read, search and save them without a connection.',
  },
  {
    q: 'Where do the quotes come from?',
    a: 'Most come from Wikiquote, written by its contributors under the CC BY-SA 3.0 licence, plus the collection Quotify first shipped with. We leave out quotes that Wikiquote marks as disputed or misattributed. See the Quote sources page for details.',
  },
  {
    q: 'Are the quotes always accurate?',
    a: 'We take care, but tracing who first said something is hard and mistakes can happen. If you spot a wrong attribution or a typo, please email us with the quote and we will fix it.',
  },
  {
    q: 'How do I get a daily quote notification?',
    a: 'Open Settings, switch on Daily notification, allow notifications when asked, and choose a time. You will get that day’s quote, the same one shown on the Today screen and in the widget.',
  },
  {
    q: 'How do I add the widget?',
    a: 'On Android, touch and hold your home screen, choose Widgets and pick Quotify. On iPhone, touch and hold the home screen, tap the plus button and search for Quotify. Open the app once first so the widget has quotes to show.',
  },
  {
    q: 'Can I share a quote as an image?',
    a: 'Yes. Open a quote, choose a card style under it, then tap the picture button to share it as an image. You can also copy the text or share it as plain text.',
  },
  {
    q: 'What happens to my favourites if I switch phones?',
    a: 'Favourites and collections are stored on your phone only, since Quotify has no account. They do not move to a new phone automatically. You can export your saved list from the Saved tab and keep a copy.',
  },
  {
    q: 'Does Quotify collect my data?',
    a: 'No. The app has no account and no tracking, and it does not send your favourites or settings anywhere. Read the privacy policy for the full details.',
  },
  {
    q: 'I used an older version. Did I lose my favourites?',
    a: 'No. When you update, favourites saved in earlier versions are brought across automatically.',
  },
] as const;

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }}
      />
      <PageHero eyebrow="FAQ" title="Questions, answered" />
      <Container>
        <div className="max-w-3xl">
          <Accordion items={FAQ.map((item) => ({ q: item.q, a: <p>{item.a}</p> }))} />
          <p className="mt-8 text-text-secondary">
            Still stuck? <a className="font-semibold text-primary-text underline" href={`mailto:${SITE.email}`}>Email us</a> or read{' '}
            <Link className="font-semibold text-primary-text underline" href="/credits">
              where the quotes come from
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
