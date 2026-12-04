import type { ReactNode } from 'react'

// A table in a box that scrolls sideways on a phone (390px), with its title always visible above it and a swipe hint
// on small screens. The region is focusable so keyboard users can scroll it too.
export default function ScrollTable({
  id,
  title,
  hint = 'Swipe sideways for every rate',
  children,
}: {
  /** Used for the title's id; the table inside should set aria-labelledby={`${id}-title`}. */
  id: string
  title: string
  /** Swipe hint shown on phones; pass null for a narrow table that never scrolls. */
  hint?: string | null
  children: ReactNode
}) {
  const titleId = `${id}-title`
  return (
    <figure className="not-prose my-6 overflow-hidden rounded-xl border border-surface-border bg-white">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 bg-navy px-4 py-3">
        <span id={titleId} className="font-display text-base font-bold text-white">
          {title}
        </span>
        {hint && (
          <span className="text-xs font-medium text-amber-500 sm:hidden" aria-hidden="true">
            {hint} &rarr;
          </span>
        )}
      </figcaption>
      <div
        role="region"
        aria-labelledby={titleId}
        tabIndex={0}
        className="overflow-x-auto overscroll-x-contain focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500"
      >
        {children}
      </div>
    </figure>
  )
}

/** Shared cell classes, so every table on the page looks the same. */
export const cell = {
  table: 'w-full border-separate border-spacing-0 text-sm tabular-nums',
  headSticky:
    'sticky left-0 z-20 border-b border-r border-surface-border bg-cream px-3 py-2.5 text-left align-bottom font-semibold text-charcoal',
  head: 'border-b border-surface-border bg-cream px-3 py-2.5 text-right align-bottom font-semibold text-charcoal whitespace-nowrap',
  rowSticky: 'sticky left-0 z-10 border-r border-surface-border px-3 text-left font-semibold text-charcoal whitespace-nowrap',
  row: 'px-3 text-right text-charcoal-600 whitespace-nowrap',
  /** Zebra striping; sticky cells need their own background so scrolled cells don't show through. */
  stripe: (i: number) => (i % 2 ? 'bg-cream' : 'bg-white'),
}
