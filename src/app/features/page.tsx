import { Bell, FolderHeart, Image as ImageIcon, LayoutGrid, Moon, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { StoreButtons } from '@/components/StoreButtons';
import { Container, PageHero } from '@/components/ui';
import { getStats } from '@/lib/library';
import { pageMeta } from '@/lib/metadata';

export const metadata = pageMeta(
  'Features',
  'Quote of the day, 50,000 quotes with search, collections, share cards, a daily reminder and a home-screen widget. See what Quotify does.',
  '/features',
);

export default function FeaturesPage() {
  const stats = getStats();
  const features = [
    {
      icon: Sparkles,
      title: 'A quote of the day',
      body: 'Open the app and today’s quote is waiting. Tap New quote for another, or filter to the topics you care about, like courage, friendship or work.',
    },
    {
      icon: Search,
      title: `Search ${stats.quotes.toLocaleString('en-US')} quotes`,
      body: `Search across quote text, authors and topics at once. Browse ${stats.authors.toLocaleString('en-US')} authors and ${stats.topics} topics, all on your phone.`,
    },
    {
      icon: FolderHeart,
      title: 'Favourites and collections',
      body: 'Tap the heart to save a quote. Group favourites into collections such as Morning, Motivation or For Mum, and export your list any time.',
    },
    {
      icon: ImageIcon,
      title: 'Share cards',
      body: 'Turn any quote into a picture in one of six styles, from deep Dusk gradients to quiet Paper. Share it anywhere, or copy the text.',
    },
    {
      icon: Bell,
      title: 'Daily reminder',
      body: 'Choose a time and get that day’s quote as a notification. Tap it to open the quote. Notifications are optional and stay on your device.',
    },
    {
      icon: LayoutGrid,
      title: 'Home-screen widget',
      body: 'Add the Quotify widget to see the quote of the day without opening the app. On Android, a refresh button shows another quote.',
    },
    {
      icon: Moon,
      title: 'Light and dark',
      body: 'Matches your phone automatically, or pick light or dark yourself. Haptic feedback is optional.',
    },
    {
      icon: ShieldCheck,
      title: 'Private by design',
      body: 'No account, no ads and no tracking. Your favourites and settings stay on your phone, and the quotes work offline.',
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Made for a calm daily habit"
        lead="Quotify does a few things well: show you a good line, help you keep it, and make it easy to share."
      />
      <Container>
        <ul className="grid gap-5 md:grid-cols-2">
          {features.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4 rounded-card border border-border bg-surface p-6 shadow-card">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary-text">
                <Icon size={22} aria-hidden />
              </span>
              <div>
                <h2 className="font-sans text-lg font-bold">{title}</h2>
                <p className="mt-2 text-text-secondary">{body}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-14 rounded-[28px] bg-primary-soft px-6 py-12 text-center">
          <h2 className="text-2xl sm:text-3xl">Free on Android and iPhone</h2>
          <div className="mt-6">
            <StoreButtons align="center" />
          </div>
        </div>
      </Container>
    </>
  );
}
