import { ASPECT } from '@/constants/aspects'
import { TONES } from '@/constants/palette'
import type { HomePageEntity } from '@/modules/pages'

import { SanityFrame } from '../media/SanityFrame'
import { ArrowLink } from '../ui/ArrowLink'
import { Emphasis } from '../ui/Emphasis'
import { SplitFeature } from '../ui/SplitFeature'

export function ArtistIntro({ section }: { section: HomePageEntity['artist'] }) {
  const { intro, body, portrait } = section
  if (!intro) return null
  return (
    <section className="section-y">
      <SplitFeature
        media={
          <SanityFrame
            image={portrait}
            aspect={ASPECT.portrait}
            shape="oval"
            tone={TONES.blush}
            sizes="(min-width: 960px) 460px, (min-width: 600px) 380px, 280px"
          />
        }
      >
        {intro.eyebrow && <p className="eyebrow">{intro.eyebrow}</p>}
        <h2 className="font-serif text-h2 font-normal">
          <Emphasis text={intro.heading} />
        </h2>
        {body && <p className="max-w-150 text-lead font-light text-soft">{body}</p>}
        <ArrowLink href="/about">Read my story</ArrowLink>
      </SplitFeature>
    </section>
  )
}
