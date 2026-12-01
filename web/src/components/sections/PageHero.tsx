import type { PageHeroEntity } from '@/modules/pages'

import { Emphasis } from '../ui/Emphasis'
import { Ornament } from '../ui/Ornament'

export function PageHero({ hero }: { hero: PageHeroEntity }) {
  return (
    <section className="pt-[clamp(4rem,9vw,7.5rem)] pb-[clamp(2.5rem,5vw,4rem)] text-center">
      <div className="page-wrap flex flex-col items-center gap-5">
        {hero.eyebrow && <p className="eyebrow">{hero.eyebrow}</p>}
        <h1 className="font-serif text-h1 font-normal">
          <Emphasis text={hero.title} />
        </h1>
        {hero.lead && <p className="max-w-140 text-lead font-light text-soft">{hero.lead}</p>}
        <Ornament />
      </div>
    </section>
  )
}
