import { optionalText } from '@/lib/text'

import type { TestimonialModel } from '../models'

export interface TestimonialEntity {
  id: string
  quote: string
  name: string
  role: string | null
}

export const TestimonialEntity = {
  fromJson(json: TestimonialModel): TestimonialEntity | null {
    const quote = optionalText(json.quote)
    const name = optionalText(json.name)
    if (!quote || !name) return null
    return { id: json._id, quote, name, role: optionalText(json.role) }
  },

  fromJsonList(json: TestimonialModel[]): TestimonialEntity[] {
    return json.flatMap((item) => TestimonialEntity.fromJson(item) ?? [])
  },
}
