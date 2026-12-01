import { ASPECT } from '@/constants/aspects'
import { TONES } from '@/constants/palette'
import type { AboutPageEntity } from '@/modules/pages'

import { SanityFrame } from '../media/SanityFrame'
import { CheckList } from '../ui/CheckList'
import { Emphasis } from '../ui/Emphasis'
import { SplitFeature } from '../ui/SplitFeature'

export function OnLocationSection({ section }: { section: AboutPageEntity['onLocation'] }) {
  const { intro, body, points, image, detailImage } = section
  if (!intro) return null
  return (
    <section className="section-y">
      <SplitFeature
        reverse
        wideMedia
        media={
          <div className="relative pb-12 sm:pb-18">
            <SanityFrame
              image={image}
              aspect={ASPECT.locationWide}
              shape="rect"
              tone={TONES.champagne}
              sizes="(min-width: 960px) 460px, 82vw"
              className="w-[82%]"
            />
            <SanityFrame
              image={detailImage}
              aspect={ASPECT.locationSmall}
              shape="oval"
              tone={TONES.rose}
              sizes="(min-width: 960px) 240px, 42vw"
              className="absolute right-0 bottom-0 w-[42%] border-[6px] border-bg sm:border-8"
            />
          </div>
        }
      >
        {intro.eyebrow && <p className="eyebrow">{intro.eyebrow}</p>}
        <h2 className="font-serif text-h2 font-normal">
          <Emphasis text={intro.heading} />
        </h2>
        {body && <p className="max-w-150 text-lead font-light text-soft">{body}</p>}
        {points.length > 0 && <CheckList items={points} />}
      </SplitFeature>
    </section>
  )
}
