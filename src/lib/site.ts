export const SITE = {
  name: 'Quotify',
  url: 'https://quotify.dhruvchheda.com',
  email: 'me@dhruvchheda.com',
  tagline: 'A quote for every day.',
  description:
    'Quotify gives you a quote of the day, a library of 50,000 quotes to search and save, share cards, a daily reminder and a home-screen widget. Free for Android and iPhone.',
  version: '1.1.0',
  updated: '2026-11-29',
} as const;

/** Default social preview image (public/og.png, 1200x630). */
export const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'Quotify: a quote for every day',
} as const;

export const STORE_LINKS = {
  play: 'https://play.google.com/store/apps/details?id=com.dhruvchheda.quotify',
  appStore: 'https://apps.apple.com/us/app/quotify-daily-inspiration/id6752856211',
} as const;

export const SOCIAL = {
  github: 'https://github.com/chhedadhruv',
  linkedin: 'https://www.linkedin.com/in/dhruv-chheda',
  x: 'https://x.com/ChhedaDhruv4',
} as const;

export const NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/topics', label: 'Topics' },
  { href: '/authors', label: 'Authors' },
  { href: '/faq', label: 'FAQ' },
  { href: '/about', label: 'About' },
] as const;
