import type { SectionIntroEntity } from '@/modules/pages'
import type { TestimonialEntity } from '@/modules/testimonials'

import { SectionHead } from '../ui/SectionHead'

interface TestimonialsProps {
  intro: SectionIntroEntity | null
  items: TestimonialEntity[]
}

/** Hidden entirely until Imelda adds real words from real clients. */
export function Testimonials({ intro, items }: TestimonialsProps) {
  if (items.length === 0) return null
  return (
    <section className="bg-surface section-y">
      <div className="page-wrap">
        {intro && <SectionHead intro={intro} />}
        {/* auto-fit: one, two or three quotes all fill the row evenly. */}
        <div className="mx-auto grid max-w-160 grid-cols-1 gap-[clamp(1.5rem,3vw,2.5rem)] lg:max-w-none lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
          {items.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col gap-4 border border-line bg-card p-6 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="h-8 font-serif text-[4.5rem] leading-[0.6] text-accent"
              >
                &ldquo;
              </span>
              <blockquote className="font-serif text-quote">
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="mt-auto text-[0.8125rem] tracking-[0.18em] text-muted uppercase">
                {item.name}
                {item.role && <>, {item.role}</>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
