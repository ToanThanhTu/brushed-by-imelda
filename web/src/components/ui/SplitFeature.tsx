import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

interface SplitFeatureProps {
  media: ReactNode
  children: ReactNode
  /** Media on the right on wide screens. On phones the media always comes first. */
  reverse?: boolean
  /** Wider media column, for the two-photo composition on the About page. */
  wideMedia?: boolean
}

/** Photo beside text, wrapping to a stack on narrow screens. */
export function SplitFeature({ media, children, reverse, wideMedia }: SplitFeatureProps) {
  return (
    <div
      className={cn(
        'page-wrap flex flex-wrap items-center gap-[clamp(2.5rem,7vw,7rem)]',
        reverse && 'flex-row-reverse',
      )}
    >
      <div
        className={cn(
          'mx-auto w-full min-w-0 lg:mx-0',
          wideMedia
            ? 'max-w-140 flex-[1_1_27.5rem]'
            : 'max-w-70 flex-[1_1_20rem] sm:max-w-95 lg:max-w-115',
        )}
      >
        {media}
      </div>
      <div className="flex min-w-0 flex-[999_1_28.75rem] flex-col gap-6">{children}</div>
    </div>
  )
}
