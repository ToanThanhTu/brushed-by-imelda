import { defineQuery } from 'next-sanity'

// Fragments are imported by relative file path, not module barrels or the @/ alias, so Sanity
// TypeGen can resolve the interpolations statically when it generates the result types.
import { galleryImageFragment, publishedPhotosFilter } from '../gallery/queries'
import { imageFragment } from '../media/queries'
import { serviceCategoryFragment, visibleCategoriesFilter } from '../services/queries'
import { seoFragment } from '../site/queries'
import { testimonialFragment } from '../testimonials/queries'

/** One query per page: a page's data requirements live in one readable place. */

export const homePageQuery = defineQuery(`{
  "page": *[_id == "homePage"][0]{
    hero{ eyebrow, title, lead, "image": image${imageFragment}, "detailImage": detailImage${imageFragment} },
    statement,
    servicesSection{ eyebrow, heading },
    experienceSection{ eyebrow, heading, "steps": coalesce(steps[]{ _key, title, text }, []) },
    inclusiveSection{ eyebrow, heading, body, "points": coalesce(points, []) },
    artistSection{ eyebrow, heading, body, "portrait": portrait${imageFragment} },
    recentWorkSection{ eyebrow, heading },
    testimonialsSection{ eyebrow, heading },
    "seo": seo${seoFragment}
  },
  "services": *[${visibleCategoriesFilter} && showOnHome == true] | order(orderRank) ${serviceCategoryFragment},
  "featuredWork": *[${publishedPhotosFilter} && featured == true] | order(orderRank) [0...4] ${galleryImageFragment},
  "testimonials": *[_type == "testimonial" && defined(quote)] | order(orderRank) [0...3] ${testimonialFragment}
}`)

export const aboutPageQuery = defineQuery(`{
  "page": *[_id == "aboutPage"][0]{
    hero{ eyebrow, title, lead },
    storySection{ eyebrow, heading, body, "portrait": portrait${imageFragment} },
    philosophySection{ eyebrow, heading, "values": coalesce(values[]{ _key, title, text }, []) },
    onLocationSection{
      eyebrow, heading, body,
      "points": coalesce(points, []),
      "image": image${imageFragment},
      "detailImage": detailImage${imageFragment}
    },
    credentialsSection{ eyebrow, heading, "items": coalesce(items[]{ _key, title, detail }, []) },
    "seo": seo${seoFragment}
  }
}`)

export const servicesPageQuery = defineQuery(`{
  "page": *[_id == "servicesPage"][0]{
    hero{ eyebrow, title, lead },
    "extras": coalesce(extras[]{ _key, name, price }, []),
    policiesSection{ eyebrow, heading, "policies": coalesce(policies[]{ _key, title, text }, []) },
    "seo": seo${seoFragment}
  },
  "categories": *[${visibleCategoriesFilter}] | order(orderRank) ${serviceCategoryFragment}
}`)

export const galleryPageQuery = defineQuery(`{
  "page": *[_id == "galleryPage"][0]{
    hero{ eyebrow, title, lead },
    instagramSection{ eyebrow, heading, body },
    "seo": seo${seoFragment}
  },
  "items": *[${publishedPhotosFilter}] | order(orderRank) ${galleryImageFragment}
}`)

export const contactPageQuery = defineQuery(`{
  "page": *[_id == "contactPage"][0]{
    hero{ eyebrow, title, lead },
    formNote,
    bookingSection{ eyebrow, heading, "steps": coalesce(steps[]{ _key, title, text }, []) },
    faqSection{ eyebrow, heading, "items": coalesce(items[]{ _key, question, answer }, []) },
    "seo": seo${seoFragment}
  },
  "categories": *[${visibleCategoriesFilter}] | order(orderRank){ "title": coalesce(title, "") }
}`)
