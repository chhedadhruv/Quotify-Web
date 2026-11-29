import Link from 'next/link';
import { Container, PageHero, Prose } from '@/components/ui';
import { pageMeta } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = pageMeta(
  'Privacy policy',
  'Quotify has no accounts, no ads and no tracking in the app. Your favourites and settings stay on your phone. Read the full privacy policy.',
  '/privacy',
);

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" lead={`Last updated ${SITE.updated}.`} />
      <Container>
        <Prose>
          <p>
            This policy explains what the Quotify mobile app and this website (quotify.dhruvchheda.com) do with information. The short version:
            the app does not collect or send your personal information.
          </p>

          <h2>The Quotify app</h2>
          <h3>What we do not collect</h3>
          <p>
            Quotify has no accounts and no sign-in. It does not collect your name, email address, location, contacts or device identifiers. It has
            no advertising and does not include analytics or crash-reporting services. It does not send your favourites, collections or settings to
            us or to anyone else.
          </p>
          <h3>What stays on your device</h3>
          <ul>
            <li>Your favourites and collections.</li>
            <li>Your settings: theme, card style, haptics, the categories you picked and your notification time.</li>
            <li>The quote library itself, so quotes work without an internet connection.</li>
          </ul>
          <p>This information is removed when you uninstall the app.</p>
          <h3>Notifications</h3>
          <p>
            The optional daily notification is scheduled on your phone. There is no push-notification service and no server involved. The app asks
            for notification permission only when you switch the reminder on, and you can turn it off at any time in Settings or in your phone&apos;s
            system settings.
          </p>
          <h3>Widgets</h3>
          <p>
            The home-screen widget shows quotes the app has stored on your phone. It does not connect to the internet.
          </p>
          <h3>Sharing</h3>
          <p>
            When you share a quote as text or as an image, your phone&apos;s share sheet passes it to the app you choose. That app&apos;s own
            privacy policy then applies. Quotify does not see where you send it.
          </p>

          <h2>This website</h2>
          <p>
            The website is hosted on Vercel, which keeps standard server logs. We use Vercel Web Analytics to count page views and learn which
            pages are useful. It reports aggregate information such as the page visited, the referring site, country, device type and browser. It
            does not use cookies and does not build profiles of individual visitors.
          </p>
          <p>
            If you choose a light or dark theme, your browser stores that choice locally on your device (local storage) so the site remembers it. It
            is never sent to us.
          </p>
          <p>
            If you email us, we receive your email address and the message you send, and we use them only to reply. We do not add you to a mailing
            list.
          </p>

          <h2>Children</h2>
          <p>
            Quotify is suitable for a general audience. Because the app does not collect personal information, it does not knowingly collect
            information from children.
          </p>

          <h2>Quote content</h2>
          <p>
            Quotes come from third-party sources. See <Link href="/credits">Quote sources and licences</Link>.
          </p>

          <h2>Changes</h2>
          <p>
            If this policy changes, we will update it here and change the date at the top. If we ever add a feature that collects information, we
            will describe it here first.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about privacy? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </Prose>
      </Container>
    </>
  );
}
