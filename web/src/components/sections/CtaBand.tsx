import type { CtaEntity } from '@/modules/site'

import { ButtonLink } from '../ui/ButtonLink'
import { Emphasis } from '../ui/Emphasis'

export function CtaBand({ cta }: { cta: CtaEntity | null }) {
  if (!cta) return null
  return (
    <section className="bg-accent py-[clamp(5rem,10vw,7.5rem)] text-center text-white [--eyebrow-color:rgb(255_255_255/0.82)]">
      <div className="page-wrap flex flex-col items-center gap-5">
        {cta.eyebrow && <p className="eyebrow">{cta.eyebrow}</p>}
        <h2 className="font-serif text-cta font-normal">
          <Emphasis text={cta.heading} />
        </h2>
        {cta.text && (
          <p className="mb-2 max-w-130 text-lead font-light text-white/90">{cta.text}</p>
        )}
        <ButtonLink href="/contact" variant="light">
          Enquire now
        </ButtonLink>
      </div>
    </section>
  )
}
