import { ASPECT } from '@/constants/aspects'
import { toneAt } from '@/constants/palette'
import type { GalleryItemEntity } from '@/modules/gallery'
import type { SectionIntroEntity } from '@/modules/pages'

import { SanityFrame } from '../media/SanityFrame'
import { ArrowLink } from '../ui/ArrowLink'
import { SectionHead } from '../ui/SectionHead'

interface FeaturedWorkProps {
  intro: SectionIntroEntity | null
  items: GalleryItemEntity[]
}

export function FeaturedWork({ intro, items }: FeaturedWorkProps) {
  if (items.length === 0) return null
  return (
    <section className="border-t border-line section-y">
      <div className="page-wrap">
        {intro && <SectionHead intro={intro} />}
        <ul
          role="list"
          className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-4 sm:gap-4 lg:gap-6"
        >
          {items.map((item, index) => (
            <li key={item.id}>
              <figure className="group flex flex-col gap-3.5 text-center">
                <SanityFrame
                  image={item.image}
                  aspect={ASPECT.work}
                  tone={toneAt(index)}
                  sizes="(min-width: 960px) 280px, (min-width: 600px) 23vw, 46vw"
                  className="transition-transform duration-400 group-hover:-translate-y-1.5"
                />
                <figcaption className="font-serif text-[1.0625rem] leading-tight italic sm:text-[1.1875rem] lg:text-[1.375rem]">
                  {item.title}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex justify-center">
          <ArrowLink href="/gallery">View the portfolio</ArrowLink>
        </div>
      </div>
    </section>
  )
}
