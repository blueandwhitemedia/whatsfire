import type { TocItem } from '@/lib/toc'

// "On this page" list at the top of an article (#40.20). Shown only when there are enough sections to need it.
export default function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < 3) return null

  return (
    <nav aria-labelledby="toc-heading" className="mt-6 rounded-xl border border-surface-border bg-white p-5 sm:p-6">
      <p id="toc-heading" className="text-xs font-semibold uppercase tracking-wider text-charcoal-400 mb-3">
        On this page
      </p>
      <ol className="space-y-2 text-[15px] leading-snug">
        {items.map((item, i) => (
          <li key={item.id} className="flex gap-3">
            <span className="w-5 flex-shrink-0 text-right font-semibold tabular-nums text-amber-700" aria-hidden="true">
              {i + 1}
            </span>
            <a href={`#${item.id}`} className="text-forest hover:text-navy hover:underline underline-offset-2">
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
