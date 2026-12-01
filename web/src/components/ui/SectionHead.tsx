import { cn } from '@/lib/cn'
import type { SectionIntroEntity } from '@/modules/pages'

import { Emphasis } from './Emphasis'

interface SectionHeadProps {
  intro: SectionIntroEntity
  align?: 'center' | 'start'
  className?: string
}

export function SectionHead({ intro, align = 'center', className }: SectionHeadProps) {
  return (
    <div
      className={cn(
        'mb-[clamp(2.5rem,5vw,4rem)] flex flex-col gap-3.5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {intro.eyebrow && <p className="eyebrow">{intro.eyebrow}</p>}
      <h2 className="font-serif text-h2 font-normal">
        <Emphasis text={intro.heading} />
      </h2>
    </div>
  )
}
