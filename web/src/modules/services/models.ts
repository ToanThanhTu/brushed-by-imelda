import type { ServicesPageQueryResult } from '@/sanity/types.gen'

/** Every page projects categories with serviceCategoryFragment, so they share this shape. */
export type ServiceCategoryModel = ServicesPageQueryResult['categories'][number]

export type ServiceItemModel = ServiceCategoryModel['items'][number]
