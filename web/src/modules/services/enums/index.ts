import type { ServiceItem } from '@/sanity/types.gen'

export type ServiceType = NonNullable<ServiceItem['serviceType']>

/** Typed against the generated union, so a new Studio option fails the typecheck until labelled. */
export const SERVICE_TYPE_LABELS: Record<ServiceType, string> = {
  hairAndMakeup: 'Hair & makeup',
  makeup: 'Makeup',
  hair: 'Hair',
}

/** Display order for choices, e.g. the enquiry form. */
export const SERVICE_TYPES = [
  'hairAndMakeup',
  'makeup',
  'hair',
] as const satisfies readonly ServiceType[]
