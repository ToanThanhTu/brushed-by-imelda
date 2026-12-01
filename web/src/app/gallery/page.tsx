import type { Metadata } from 'next'

import { GalleryExplorer } from '@/components/gallery/GalleryExplorer'
import { CtaBand } from '@/components/sections/CtaBand'
import { InstagramBand } from '@/components/sections/InstagramBand'
import { PageHero } from '@/components/sections/PageHero'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { ASPECT } from '@/constants/aspects'
import { galleryFilters, toGalleryTile } from '@/modules/gallery'
import { getGalleryPage } from '@/modules/pages'
import { buildMetadata, getSiteSettings } from '@/modules/site'

export async function generateMetadata(): Promise<Metadata> {
  const [settings, page] = await Promise.all([getSiteSettings(), getGalleryPage()])
  return buildMetadata({
    settings,
    seo: page.seo,
    title: 'Bridal Hair & Makeup Portfolio',
    path: '/gallery',
  })
}

export default async function Gallery() {
  const [settings, page] = await Promise.all([getSiteSettings(), getGalleryPage()])
  // Photos are cropped on the server, so the interactive grid receives plain, ready-made URLs.
  const tiles = page.items.flatMap((item) => toGalleryTile(item, ASPECT.work) ?? [])

  return (
    <>
      <PageHero hero={page.hero} />
      <section className="section-tight">
        <div className="page-wrap">
          {tiles.length > 0 ? (
            <GalleryExplorer tiles={tiles} filters={galleryFilters(tiles)} />
          ) : (
            <div className="flex flex-col items-center gap-5 text-center">
              <p className="max-w-140 text-lead font-light text-soft">
                New photos are on their way. In the meantime, my latest work is on Instagram.
              </p>
              {settings.instagram && (
                <ArrowLink href={settings.instagram.url}>
                  See @{settings.instagram.handle}
                </ArrowLink>
              )}
            </div>
          )}
        </div>
      </section>
      <InstagramBand section={page.instagram} instagram={settings.instagram} />
      <CtaBand cta={settings.cta} />
    </>
  )
}
