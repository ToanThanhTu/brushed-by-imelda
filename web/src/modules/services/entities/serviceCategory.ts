import { optionalText, text } from '@/lib/text'
import { ImageEntity } from '@/modules/media'

import { SERVICE_TYPE_LABELS, type ServiceType } from '../enums'
import type { ServiceCategoryModel, ServiceItemModel } from '../models'

export interface ServiceItemEntity {
  key: string
  name: string
  description: string | null
  serviceType: ServiceType | null
  serviceTypeLabel: string | null
  duration: string | null
  price: string
}

export interface ServiceCategoryEntity {
  id: string
  title: string
  /** Safe fragment id for /services#bridal links. */
  anchor: string
  intro: string | null
  items: ServiceItemEntity[]
  summary: string | null
  startingPrice: string | null
  image: ImageEntity | null
}

function toItem(json: ServiceItemModel): ServiceItemEntity | null {
  const name = optionalText(json.name)
  if (!name) return null
  const serviceType = json.serviceType ?? null
  return {
    key: json._key,
    name,
    description: optionalText(json.description),
    serviceType,
    serviceTypeLabel: serviceType ? SERVICE_TYPE_LABELS[serviceType] : null,
    duration: optionalText(json.duration),
    price: text(json.price),
  }
}

export const ServiceCategoryEntity = {
  fromJson(json: ServiceCategoryModel): ServiceCategoryEntity {
    return {
      id: json._id,
      title: text(json.title),
      anchor: text(json.anchor)
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-'),
      intro: optionalText(json.intro),
      items: (json.items ?? []).flatMap((item) => toItem(item) ?? []),
      summary: optionalText(json.summary),
      startingPrice: optionalText(json.startingPrice),
      image: ImageEntity.fromJson(json.image),
    }
  },
}
