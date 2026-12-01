// Relative file import (not the barrel or @/ alias) so Sanity TypeGen can resolve the fragment.
import { imageFragment } from '../media/queries'

/** Portfolio photos that actually have a photo uploaded, in Imelda's drag-and-drop order. */
export const publishedPhotosFilter = /* groq */ `_type == "galleryImage" && defined(image.asset)`

export const galleryImageFragment = /* groq */ `{
  _id,
  "title": coalesce(title, ""),
  category,
  "image": image${imageFragment}
}`
