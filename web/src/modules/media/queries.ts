/**
 * Projects a siteImage field into everything an image needs: the asset id for the URL
 * builder, crop and hotspot (which live on the field, not the asset, so the whole object must
 * be projected), the intrinsic size for zero layout shift, and the blur placeholder.
 *
 * Use as: "image": image${imageFragment}
 */
export const imageFragment = /* groq */ `{
  "alt": coalesce(alt, ""),
  crop,
  hotspot,
  "asset": asset->{
    _id,
    "lqip": metadata.lqip,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height
  }
}`
