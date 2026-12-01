// Relative file import (not the barrel or @/ alias) so Sanity TypeGen can resolve the fragment.
import { imageFragment } from '../media/queries'

/** Categories Imelda has not switched off with "Hide from the website". */
export const visibleCategoriesFilter = /* groq */ `_type == "serviceCategory" && hidden != true`

export const serviceCategoryFragment = /* groq */ `{
  _id,
  "title": coalesce(title, ""),
  "anchor": coalesce(key.current, _id),
  intro,
  "items": coalesce(items[]{ _key, name, description, serviceType, duration, price }, []),
  summary,
  startingPrice,
  "image": image${imageFragment}
}`
