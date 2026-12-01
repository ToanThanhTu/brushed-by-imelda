import { ASPECT } from '@/constants/aspects'
import { TONES } from '@/constants/palette'
import { paragraphs } from '@/lib/text'
import type { AboutPageEntity } from '@/modules/pages'

import { SanityFrame } from '../media/SanityFrame'
import { Emphasis } from '../ui/Emphasis'
import { SplitFeature } from '../ui/SplitFeature'

interface StorySectionProps {
  section: AboutPageEntity['story']
  signature: string
}

export function StorySection({ section, signature }: StorySectionProps) {
  const { intro, body, portrait } = section
  if (!intro) return null
  return (
    <section className="section-y">
      <SplitFeature
        media={
          <SanityFrame
            image={portrait}
            aspect={ASPECT.storyPortrait}
            tone={TONES.linen}
            sizes="(min-width: 960px) 460px, (min-width: 600px) 380px, 280px"
          />
        }
      >
        {intro.eyebrow && <p className="eyebrow">{intro.eyebrow}</p>}
        <h2 className="font-serif text-h2 font-normal">
          <Emphasis text={intro.heading} />
        </h2>
        {paragraphs(body).map((paragraph) => (
          <p key={paragraph} className="max-w-150 text-lead font-light text-soft">
            {paragraph}
          </p>
        ))}
        <p className="mt-2 font-serif text-[1.875rem] text-accent italic">{signature}</p>
      </SplitFeature>
    </section>
  )
}
