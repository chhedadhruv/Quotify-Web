import type { Config } from 'tailwindcss';

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

// Colours come from CSS variables (globals.css), so one class works in light and dark.
// The values match the app's palettes (src/theme/palettes.ts in the Quotify app).
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        'surface-muted': token('surface-muted'),
        border: token('border'),
        text: token('text'),
        'text-secondary': token('text-secondary'),
        primary: token('primary'),
        'primary-text': token('primary-text'),
        'on-primary': token('on-primary'),
        'primary-soft': token('primary-soft'),
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      borderRadius: { card: '20px' },
      boxShadow: {
        card: '0 1px 2px rgb(var(--shadow) / 0.06), 0 8px 24px rgb(var(--shadow) / 0.07)',
        lift: '0 24px 48px -16px rgb(var(--shadow) / 0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
