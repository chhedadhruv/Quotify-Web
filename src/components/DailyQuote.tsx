'use client';

import { Copy, RefreshCw, Share2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type Quote = { id: string; content: string; author: string; slug: string };

/** Day of the year, 1 to 366, in the visitor's local time. */
function dayOfYear(now: Date): number {
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86_400_000);
}

/**
 * The hero quote card. The static HTML always holds the first quote, so the page is stable for search
 * engines; in the browser it switches to today's quote, and "New quote" picks another.
 */
export function DailyQuote({ quotes }: { quotes: Quote[] }) {
  const [index, setIndex] = useState(0);
  const [note, setNote] = useState('');
  const quote = quotes[index];

  useEffect(() => {
    setIndex(dayOfYear(new Date()) % quotes.length);
  }, [quotes.length]);

  const another = () => {
    setIndex((current) => {
      const next = Math.floor(Math.random() * (quotes.length - 1));
      return next >= current ? next + 1 : next;
    });
    setNote('');
  };

  const text = `“${quote.content}” — ${quote.author}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setNote('Copied to clipboard');
    } catch {
      setNote('Could not copy. Select the text and copy it instead.');
    }
  };

  const share = async () => {
    if (typeof navigator.share !== 'function') return copy();
    try {
      await navigator.share({ text, url: 'https://quotify.dhruvchheda.com' });
    } catch {
      // The visitor closed the share sheet.
    }
  };

  const button =
    'inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-semibold text-white transition hover:bg-white/25';

  return (
    <div className="rounded-[28px] bg-gradient-to-br from-[#312E81] to-[#7C3AED] p-8 text-white shadow-lift sm:p-10">
      <span aria-hidden className="font-serif text-7xl leading-none text-white/70">
        {'“'}
      </span>
      <div aria-live="polite">
        <p className="quote-text -mt-4 text-2xl leading-snug sm:text-3xl">{quote.content}</p>
        <p className="mt-5 text-base font-semibold text-[#D9D4FF]">
          {'— '}
          <Link href={`/authors/${quote.slug}`} className="underline underline-offset-4">
            {quote.author}
          </Link>
        </p>
      </div>
      <div className="mt-7 flex flex-wrap gap-2">
        <button type="button" onClick={another} className={button}>
          <RefreshCw size={16} aria-hidden /> New quote
        </button>
        <button type="button" onClick={copy} className={button}>
          <Copy size={16} aria-hidden /> Copy
        </button>
        <button type="button" onClick={share} className={button}>
          <Share2 size={16} aria-hidden /> Share
        </button>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-[#D9D4FF]">
        {note}
      </p>
    </div>
  );
}
