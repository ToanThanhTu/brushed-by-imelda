import { TONES } from '@/constants/palette'
import type { GalleryPageEntity } from '@/modules/pages'
import type { InstagramChannel } from '@/modules/site'

import { ArrowLink } from '../ui/ArrowLink'
import { Emphasis } from '../ui/Emphasis'

const TILE_TONES = [
  TONES.sand,
  TONES.berry,
  TONES.porcelain,
  TONES.rose,
  TONES.champagne,
  TONES.bronze,
]

interface InstagramBandProps {
  section: GalleryPageEntity['instagram']
  instagram: InstagramChannel | null
}

export function InstagramBand({ section, instagram }: InstagramBandProps) {
  if (!instagram || !section.intro) return null
  const { intro, body } = section
  return (
    <section className="bg-surface section-y">
      <div className="page-wrap flex flex-wrap items-center gap-[clamp(2.5rem,6vw,6rem)]">
        <div className="flex min-w-0 flex-[1_1_20rem] flex-col gap-5">
          {intro.eyebrow && <p className="eyebrow">{intro.eyebrow}</p>}
          <h2 className="font-serif text-h2 font-normal">
            <Emphasis text={intro.heading} />
          </h2>
          {body && <p className="max-w-150 text-lead font-light text-soft">{body}</p>}
          <ArrowLink href={instagram.url}>Follow @{instagram.handle}</ArrowLink>
        </div>
        <div
          aria-hidden="true"
          className="grid min-w-0 flex-[999_1_32.5rem] grid-cols-3 gap-1.5 sm:gap-2.5"
        >
          {TILE_TONES.map((tone) => (
            <div
              key={tone}
              className="aspect-square shape-rect"
              style={{ backgroundColor: tone }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
