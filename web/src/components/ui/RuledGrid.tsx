import { cn } from '@/lib/cn'
import { toRoman } from '@/lib/roman'
import type { TextItemEntity } from '@/modules/pages'

interface RuledGridProps {
  items: TextItemEntity[]
  columns: 2 | 3 | 4
  /** Numbered items are an ordered list (steps); unnumbered ones are not (policies). */
  numbered?: boolean
  className?: string
}

const COLUMNS: Record<RuledGridProps['columns'], string> = {
  2: 'sm:grid-cols-2 sm:gap-x-[clamp(1.5rem,5vw,5rem)] sm:gap-y-0',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
}

/** Steps, values and policies: a grid of items, each under a fine rule. */
export function RuledGrid({ items, columns, numbered = true, className }: RuledGridProps) {
  const List = numbered ? 'ol' : 'ul'
  return (
    // Tailwind removes list markers, which makes Safari drop list semantics; role restores them.
    <List
      role="list"
      className={cn('grid gap-7 sm:gap-[clamp(1.5rem,3vw,2.5rem)]', COLUMNS[columns], className)}
    >
      {items.map((item, index) => (
        <li key={item.key} className="flex flex-col gap-3 border-t border-line-strong pt-6">
          {numbered && (
            <span
              aria-hidden="true"
              className="font-serif text-[2.5rem] leading-none text-accent italic"
            >
              {toRoman(index + 1)}
            </span>
          )}
          <h3 className="font-serif text-h3 font-medium">{item.title}</h3>
          {item.text && <p className="text-base leading-[1.7] font-light text-soft">{item.text}</p>}
        </li>
      ))}
    </List>
  )
}
