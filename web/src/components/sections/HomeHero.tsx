import { ASPECT } from '@/constants/aspects'
import { SKIN_SWATCHES, TONES } from '@/constants/palette'
import type { HomePageEntity } from '@/modules/pages'

import { SanityFrame } from '../media/SanityFrame'
import { ButtonLink } from '../ui/ButtonLink'
import { Emphasis } from '../ui/Emphasis'
import { Swatches } from '../ui/Swatches'

const SHADES = SKIN_SWATCHES.map((swatch) => swatch.tone)

export function HomeHero({ hero }: { hero: HomePageEntity['hero'] }) {
  return (
    <section className="page-wrap">
      <div className="flex flex-wrap items-center gap-[clamp(2.5rem,6vw,6rem)] pt-[clamp(2.25rem,7vw,6.5rem)] pb-[clamp(4rem,9vw,7.5rem)]">
        <div className="flex min-w-0 flex-[999_1_32.5rem] flex-col items-start gap-6.5">
          {hero.eyebrow && <p className="eyebrow">{hero.eyebrow}</p>}
          <h1 className="font-serif text-display font-normal accent-em">
            <Emphasis text={hero.title} />
          </h1>
          {hero.lead && <p className="max-w-140 text-lead font-light text-soft">{hero.lead}</p>}
          <div className="mt-1 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <ButtonLink href="/contact">Enquire about your date</ButtonLink>
            <ButtonLink href="/services" variant="outline">
              Services &amp; pricing
            </ButtonLink>
          </div>
          <div className="mt-3 flex w-full flex-wrap items-center gap-x-4 gap-y-2.5 border-t border-line pt-6">
            <Swatches colors={SHADES} size={18} label="Foundation shades from porcelain to ebony" />
            <span className="text-sm tracking-[0.03em] text-muted">
              Artistry for every age and skin tone
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-85 min-w-0 flex-[1_1_23.75rem] pb-10 pl-10 sm:max-w-110 sm:pb-14 sm:pl-14 lg:mx-0 lg:max-w-125">
          <SanityFrame
            image={hero.image}
            aspect={ASPECT.heroMirror}
            tone={TONES.sand}
            sizes="(min-width: 960px) 444px, (min-width: 600px) 384px, 300px"
            priority
          />
          <SanityFrame
            image={hero.detailImage}
            aspect={ASPECT.heroCompact}
            shape="oval"
            tone={TONES.berry}
            sizes="200px"
            className="absolute bottom-0 left-0 w-[40%] border-[6px] border-bg sm:border-8"
          />
        </div>
      </div>
    </section>
  )
}
