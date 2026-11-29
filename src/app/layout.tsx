import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { OG_IMAGE, SITE } from '@/lib/site';
import './globals.css';

const inter = localFont({
  variable: '--font-inter',
  display: 'swap',
  src: [
    { path: '../../public/fonts/Inter_400Regular.ttf', weight: '400', style: 'normal' },
    { path: '../../public/fonts/Inter_600SemiBold.ttf', weight: '600', style: 'normal' },
    { path: '../../public/fonts/Inter_700Bold.ttf', weight: '700', style: 'normal' },
  ],
});

const playfair = localFont({
  variable: '--font-playfair',
  display: 'swap',
  src: [
    { path: '../../public/fonts/PlayfairDisplay_400Regular_Italic.ttf', weight: '400', style: 'italic' },
    { path: '../../public/fonts/PlayfairDisplay_600SemiBold_Italic.ttf', weight: '600', style: 'italic' },
    { path: '../../public/fonts/PlayfairDisplay_700Bold.ttf', weight: '700', style: 'normal' },
  ],
});

const TITLE = 'Quotify: a quote for every day';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: '%s | Quotify' },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: 'Dhruv Chheda' }],
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  alternates: { canonical: SITE.url },
  openGraph: {
    siteName: SITE.name,
    type: 'website',
    url: SITE.url,
    title: TITLE,
    description: SITE.description,
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: SITE.description, images: [OG_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF7F2' },
    { media: '(prefers-color-scheme: dark)', color: '#0E0F14' },
  ],
};

// Sets the saved theme before first paint, so there is no flash of the wrong one.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
