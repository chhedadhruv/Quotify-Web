import Link from 'next/link';

type Props = {
  content: string;
  author: string;
  authorSlug?: string;
  /** Skip the author link, e.g. on that author's own page. */
  hideAuthor?: boolean;
};

/** A quote in a list. Plain HTML, so it is fully readable by search engines. */
export function QuoteCard({ content, author, authorSlug, hideAuthor }: Props) {
  return (
    <figure className="rounded-card border border-border bg-surface p-6 shadow-card">
      <blockquote className="quote-text text-lg leading-relaxed sm:text-xl">
        <p>{content}</p>
      </blockquote>
      {!hideAuthor && (
        <figcaption className="mt-4 text-sm font-semibold text-text-secondary">
          {'— '}
          {authorSlug ? (
            <Link href={`/authors/${authorSlug}`} className="underline decoration-border underline-offset-4 hover:text-text">
              {author}
            </Link>
          ) : (
            author
          )}
        </figcaption>
      )}
    </figure>
  );
}
