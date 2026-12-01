import { SKIN_SWATCHES } from '@/constants/palette'
import type { HomePageEntity } from '@/modules/pages'

import { CheckList } from '../ui/CheckList'
import { Emphasis } from '../ui/Emphasis'

/** "Every age, every skin tone": the kit promise beside the foundation shade range. */
export function InclusiveSection({ section }: { section: HomePageEntity['inclusive'] }) {
  const { intro, body, points } = section
  if (!intro) return null
  return (
    <section className="bg-surface section-y">
      <div className="page-wrap flex flex-wrap items-center gap-[clamp(2.5rem,6vw,6rem)]">
        <div className="flex min-w-0 flex-[999_1_28.75rem] flex-col gap-5.5">
          {intro.eyebrow && <p className="eyebrow">{intro.eyebrow}</p>}
          <h2 className="font-serif text-h2 font-normal">
            <Emphasis text={intro.heading} />
          </h2>
          {body && <p className="max-w-150 text-lead font-light text-soft">{body}</p>}
          {points.length > 0 && <CheckList items={points} />}
        </div>
        <ul
          role="list"
          aria-label="Foundation shade range"
          className="grid min-w-0 flex-[1_1_26.25rem] grid-cols-5 gap-x-2.5 gap-y-5 sm:gap-x-4 sm:gap-y-7"
        >
          {SKIN_SWATCHES.map((swatch) => (
            <li key={swatch.label} className="flex flex-col items-center gap-2.5 text-center">
              <span
                aria-hidden="true"
                className="aspect-square w-full max-w-19 rounded-full shadow-[inset_0_0_0_5px_rgb(255_255_255/0.35),0_0_0_1px_var(--color-line-strong),0_2px_4px_rgb(46_34_32/0.12)]"
                style={{ backgroundColor: swatch.tone }}
              />
              <span className="text-[0.625rem] leading-[1.3] tracking-[0.06em] text-muted uppercase sm:text-[0.6875rem] sm:tracking-[0.12em]">
                {swatch.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
