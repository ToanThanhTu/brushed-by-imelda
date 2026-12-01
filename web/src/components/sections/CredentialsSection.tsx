import type { AboutPageEntity } from '@/modules/pages'

import { SectionHead } from '../ui/SectionHead'

/** Hidden until there is at least one real credential to list. */
export function CredentialsSection({ section }: { section: AboutPageEntity['credentials'] }) {
  const { intro, items } = section
  if (items.length === 0) return null
  return (
    <section className="border-t border-line section-y">
      <div className="page-wrap">
        {intro && <SectionHead intro={intro} />}
        <ul role="list" className="mx-auto max-w-190 border-t border-line">
          {items.map((item) => (
            <li
              key={item.key}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 border-b border-line py-5.5"
            >
              <span className="font-serif text-h3 font-medium">{item.title}</span>
              {item.detail && (
                <span className="text-sm tracking-[0.03em] text-muted">{item.detail}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
