import type { ExtraChargeEntity } from '@/modules/pages'
import type { ServiceCategoryEntity } from '@/modules/services'

import { chipClassName } from '../ui/chipClassName'

interface ServiceMenuProps {
  categories: ServiceCategoryEntity[]
  extras: ExtraChargeEntity[]
}

/** The full price list: jump links, then one block per category, then extra charges. */
export function ServiceMenu({ categories, extras }: ServiceMenuProps) {
  return (
    <section className="section-tight">
      <div className="page-wrap">
        {categories.length > 1 && (
          <nav aria-label="Service categories" className="mb-[clamp(2.5rem,5vw,4rem)]">
            <ul role="list" className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <li key={category.id}>
                  <a href={`#${category.anchor}`} className={chipClassName()}>
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {categories.map((category) => (
          <div
            key={category.id}
            id={category.anchor}
            className="grid grid-cols-1 gap-6 border-t border-line py-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-[clamp(1.5rem,5vw,5rem)] lg:py-14"
          >
            <div className="flex flex-col gap-3">
              <h2 className="font-serif text-category font-normal italic">{category.title}</h2>
              {category.intro && (
                <p className="text-base leading-[1.7] font-light text-soft">{category.intro}</p>
              )}
            </div>
            <ul role="list">
              {category.items.map((item) => (
                <li
                  key={item.key}
                  className="flex items-start justify-between gap-4 border-b border-line py-5 first:pt-0 sm:gap-6"
                >
                  <div>
                    <p className="font-serif text-serif-md">{item.name}</p>
                    {item.description && (
                      <p className="mt-1.5 text-[0.9375rem] font-light text-soft">
                        {item.description}
                      </p>
                    )}
                    {item.serviceTypeLabel && (
                      <p className="mt-2 text-[0.6875rem] tracking-[0.16em] text-muted uppercase">
                        {item.serviceTypeLabel}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-none flex-col items-end gap-1 text-right">
                    <span className="font-serif text-[1.25rem] sm:text-[1.5rem]">{item.price}</span>
                    {item.duration && (
                      <span className="text-sm tracking-[0.03em] text-muted">{item.duration}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {extras.length > 0 && (
          <div className="mt-2 flex flex-col gap-3 bg-surface px-[clamp(1.25rem,3vw,2.25rem)] py-7">
            <h2 className="caps text-muted">Also good to know</h2>
            <ul role="list">
              {extras.map((extra) => (
                <li
                  key={extra.key}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line-strong py-3 text-base last:border-b-0"
                >
                  <span>{extra.name}</span>
                  <span className="font-serif text-[1.375rem]">{extra.price}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
