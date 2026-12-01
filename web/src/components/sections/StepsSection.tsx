import { cn } from '@/lib/cn'
import type { SectionIntroEntity, TextItemEntity } from '@/modules/pages'

import { RuledGrid } from '../ui/RuledGrid'
import { SectionHead } from '../ui/SectionHead'

interface StepsSectionProps {
  intro: SectionIntroEntity | null
  items: TextItemEntity[]
  columns: 2 | 3 | 4
  numbered?: boolean
  tone?: 'plain' | 'surface' | 'ruled'
}

const TONE: Record<NonNullable<StepsSectionProps['tone']>, string> = {
  plain: '',
  surface: 'bg-surface',
  ruled: 'border-t border-line',
}

/** Experience steps, values, booking steps and policies all share this layout. */
export function StepsSection({
  intro,
  items,
  columns,
  numbered,
  tone = 'plain',
}: StepsSectionProps) {
  if (items.length === 0) return null
  return (
    <section className={cn('section-y', TONE[tone])}>
      <div className="page-wrap">
        {intro && <SectionHead intro={intro} />}
        <RuledGrid
          items={items}
          columns={columns}
          numbered={numbered}
          className={columns === 2 ? 'mx-auto max-w-250' : undefined}
        />
      </div>
    </section>
  )
}
