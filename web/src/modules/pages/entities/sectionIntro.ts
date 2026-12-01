import { optionalText } from '@/lib/text'

import type { SectionIntroModel } from '../models'

export interface SectionIntroEntity {
  eyebrow: string | null
  /** May contain *asterisks* for italic words; render with <Emphasis>. */
  heading: string
}

export const SectionIntroEntity = {
  /** Null without a heading, which lets the section hide itself instead of rendering empty. */
  fromJson(json: SectionIntroModel | null | undefined): SectionIntroEntity | null {
    const heading = optionalText(json?.heading)
    return heading ? { eyebrow: optionalText(json?.eyebrow), heading } : null
  },
}
