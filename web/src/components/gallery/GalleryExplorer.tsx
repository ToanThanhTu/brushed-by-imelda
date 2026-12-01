'use client'

import { useState } from 'react'

import { ASPECT } from '@/constants/aspects'
import { toneAt } from '@/constants/palette'
import { useGalleryFilter } from '@/hooks/useGalleryFilter'
import type { GalleryFilterOption, GalleryTile } from '@/modules/gallery'

import { chipClassName } from '../ui/chipClassName'
import { Frame } from '../ui/Frame'
import { Lightbox } from './Lightbox'

interface GalleryExplorerProps {
  tiles: GalleryTile[]
  filters: GalleryFilterOption[]
}

/** The portfolio grid with category filters and an enlarged view. */
export function GalleryExplorer({ tiles, filters }: GalleryExplorerProps) {
  const { filter, setFilter, visible } = useGalleryFilter(tiles)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      {/* "All" plus at least two categories, or there is nothing to filter. */}
      {filters.length > 2 && (
        <div
          role="search"
          aria-label="Filter the portfolio"
          className="mb-[clamp(2.5rem,5vw,4rem)] flex flex-wrap justify-center gap-2"
        >
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
              className={chipClassName(filter === option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {`Showing ${visible.length} ${visible.length === 1 ? 'photo' : 'photos'}`}
      </p>

      {/* Every second photo sits lower on phones and desktop, for a hand-placed rhythm. */}
      <ul
        role="list"
        className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4 [&>li:nth-child(even)]:mt-10 sm:[&>li:nth-child(even)]:mt-0 lg:[&>li:nth-child(even)]:mt-14"
      >
        {visible.map((tile, index) => (
          <li key={tile.id}>
            <figure className="group flex flex-col gap-3.5 text-center">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Enlarge: ${tile.title}`}
                className="block w-full cursor-zoom-in"
              >
                <Frame
                  aspect={ASPECT.work}
                  tone={toneAt(index)}
                  image={tile.tile}
                  sizes="(min-width: 960px) 280px, (min-width: 600px) 30vw, 46vw"
                  className="transition-transform duration-400 group-hover:-translate-y-1.5"
                />
              </button>
              <figcaption>
                <span className="block font-serif text-[1.0625rem] leading-tight italic sm:text-[1.1875rem] lg:text-[1.375rem]">
                  {tile.title}
                </span>
                <span className="mt-1 block text-[0.625rem] tracking-[0.12em] text-muted uppercase sm:text-xs sm:tracking-[0.16em]">
                  {tile.categoryLabel}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <Lightbox tiles={visible} index={openIndex} onIndexChange={setOpenIndex} />
    </>
  )
}
