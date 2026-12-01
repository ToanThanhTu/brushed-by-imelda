import type { ContactPageEntity } from '@/modules/pages'

import { SectionHead } from '../ui/SectionHead'

/** Native <details>: keyboard and screen reader support with no JavaScript. */
export function FaqSection({ section }: { section: ContactPageEntity['faq'] }) {
  const { intro, items } = section
  if (items.length === 0) return null
  return (
    <section className="section-y">
      <div className="page-wrap">
        <div className="mx-auto max-w-215">
          {intro && <SectionHead intro={intro} />}
          <div className="border-t border-line">
            {items.map((item) => (
              <details key={item.key} className="group border-b border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-4.5 font-serif text-[1.25rem] sm:py-5.5 sm:text-[1.5rem] [&::-webkit-details-marker]:hidden">
                  {item.question}
                  {/* A plus whose vertical bar folds away when open, drawn in CSS. */}
                  <span
                    aria-hidden="true"
                    className="relative size-4 flex-none text-accent before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-current after:transition-transform group-open:after:scale-y-0"
                  />
                </summary>
                <p className="pb-6 text-base leading-[1.7] font-light text-soft sm:pr-12">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
