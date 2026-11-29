import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';

/** FAQ list built on native <details>, so it works without JavaScript. */
export function Accordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="divide-y divide-border rounded-card border border-border bg-surface">
      {items.map((it) => (
        <details key={it.q} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
            {it.q}
            <Plus size={20} aria-hidden className="shrink-0 text-primary-text transition group-open:rotate-45" />
          </summary>
          <div className="mt-3 text-text-secondary">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
