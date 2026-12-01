import { defineQuery } from 'next-sanity'

// Fragments are imported by relative file path, not the module barrel or the @/ alias, so
// Sanity TypeGen can resolve them statically when it generates the query result types.
import { imageFragment } from '../media/queries'

export const seoFragment = /* groq */ `{
  title,
  description,
  "image": image${imageFragment}
}`

export const siteSettingsQuery = defineQuery(`*[_id == "siteSettings"][0]{
  "brandPrefix": coalesce(brandPrefix, "Brushed by"),
  "artistName": coalesce(artistName, "Imelda"),
  "descriptor": coalesce(descriptor, "Hair & makeup artist"),
  tagline,
  topline,
  cta{ eyebrow, heading, text },
  "whatsappEnabled": coalesce(whatsappEnabled, false),
  whatsappNumber,
  "instagramEnabled": coalesce(instagramEnabled, false),
  instagramHandle,
  email,
  replyTime,
  abn,
  "city": coalesce(city, "Sydney"),
  "region": coalesce(region, "NSW"),
  "serviceAreas": coalesce(serviceAreas, []),
  travelNote,
  "availability": coalesce(availability[]{ _key, label, value }, []),
  "defaultSeo": defaultSeo${seoFragment}
}`)
