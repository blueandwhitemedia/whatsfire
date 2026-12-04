// Table of contents for articles (#40.20). A small rehype plugin gives every h2 and h3 an id (so each section can be
// linked to) and records the h2s in `toc` while the article compiles. The list is filled from the compiled headings
// themselves, so it can never drift from what the reader sees.

export interface TocItem {
  id: string
  text: string
}

interface HastNode {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

const textOf = (node: HastNode): string =>
  node.type === 'text' ? node.value ?? '' : (node.children ?? []).map(textOf).join('')

/** "401(k) vs Roth IRA: Which First?" -> "401k-vs-roth-ira-which-first" */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[%]/g, ' percent ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s-]+/g, '-')
}

export function rehypeHeadingIds(toc: TocItem[]) {
  return () => (tree: HastNode) => {
    const used = new Map<string, number>()
    const walk = (node: HastNode) => {
      if (node.type === 'element' && (node.tagName === 'h2' || node.tagName === 'h3')) {
        const text = textOf(node).trim()
        const base = slugify(text) || 'section'
        const n = used.get(base) ?? 0
        used.set(base, n + 1)
        const id = n ? `${base}-${n + 1}` : base
        node.properties = { ...(node.properties ?? {}), id }
        if (node.tagName === 'h2') toc.push({ id, text })
        return
      }
      node.children?.forEach(walk)
    }
    walk(tree)
  }
}
