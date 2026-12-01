import { optionalText } from '@/lib/text'

import type { TextItemModel } from '../models'

export interface TextItemEntity {
  key: string
  title: string
  text: string | null
}

export const TextItemEntity = {
  fromJsonList(json: TextItemModel[] | null | undefined): TextItemEntity[] {
    return (json ?? []).flatMap((item) => {
      const title = optionalText(item.title)
      return title ? [{ key: item._key, title, text: optionalText(item.text) }] : []
    })
  },
}
