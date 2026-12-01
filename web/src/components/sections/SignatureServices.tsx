import { ASPECT } from '@/constants/aspects'
import { toneAt } from '@/constants/palette'
import type { SectionIntroEntity } from '@/modules/pages'
import type { ServiceCategoryEntity } from '@/modules/services'

import { SanityFrame } from '../media/SanityFrame'
import { ArrowLink } from '../ui/ArrowLink'
import { SectionHead } from '../ui/SectionHead'

interface SignatureServicesProps {
  intro: SectionIntroEntity | null
  categories: ServiceCategoryEntity[]
}

export function SignatureServices({ intro, categories }: SignatureServicesProps) {
  if (categories.length === 0) return null
  return (
    <section className="section-y">
      <div className="page-wrap">
        {intro && <SectionHead intro={intro} />}
        <ul
          role="list"
          className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-[clamp(1.25rem,3vw,2.5rem)]"
        >
          {categories.map((category, index) => (
            <li
              key={category.id}
              className="flex flex-row items-center gap-5 text-left sm:flex-col sm:gap-3 sm:text-center"
            >
              <SanityFrame
                image={category.image}
                aspect={ASPECT.serviceCard}
                tone={toneAt(index)}
                sizes="(min-width: 960px) 380px, (min-width: 600px) 30vw, 112px"
                className="w-28 flex-none sm:mb-3 sm:w-full"
              />
              <div className="flex flex-col items-start gap-1.5 sm:items-center sm:gap-3">
                <h3 className="font-serif text-h3 font-medium">{category.title}</h3>
                {category.summary && (
                  <p className="text-base leading-[1.7] font-light text-soft">{category.summary}</p>
                )}
                {category.startingPrice && (
                  <p className="mt-1 text-[0.8125rem] tracking-[0.18em] text-accent uppercase">
                    {category.startingPrice}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex justify-center">
          <ArrowLink href="/services">All services &amp; pricing</ArrowLink>
        </div>
      </div>
    </section>
  )
}
