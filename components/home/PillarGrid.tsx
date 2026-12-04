import Link from 'next/link'
import { CATEGORY_LABELS, CATEGORY_DESCRIPTIONS } from '@/lib/utils'
import { liveCategories } from '@/lib/topics'
import { getPostsByCategory } from '@/lib/posts'
import { CategoryIcon } from '@/components/icons/SiteIcon'

// The home page's topic cards: only topics with at least one article, with how many there are (#40.21). New topics
// appear here by themselves when their first article is published.
export default function PillarGrid() {
  const topics = liveCategories().map((category) => ({ category, count: getPostsByCategory(category).length }))

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="section-label mb-3">Browse by Topic</p>
          <h2 className="font-display text-display-md font-bold text-charcoal mb-4">Pick a topic</h2>
          <p className="text-charcoal-600 max-w-2xl mx-auto">
            Each topic has its own guides, with the numbers and the sources behind them.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map(({ category, count }) => (
            <Link
              key={category}
              href={`/blog/${category}`}
              className="group card hover:border-amber-500/40 hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center text-navy group-hover:bg-amber-100 transition-colors">
                  <CategoryIcon category={category} className="w-7 h-7" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-charcoal text-base group-hover:text-navy transition-colors">
                    {CATEGORY_LABELS[category]}
                  </h3>
                  <p className="text-sm text-charcoal-600 mt-1 leading-snug">{CATEGORY_DESCRIPTIONS[category]}</p>
                  <p className="text-xs font-semibold text-forest-700 mt-2">
                    {count} {count === 1 ? 'article' : 'articles'}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
