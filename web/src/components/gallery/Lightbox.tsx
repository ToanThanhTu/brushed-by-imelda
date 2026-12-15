'use client'

import type { KeyboardEvent } from 'react'

import { useModalDialog } from '@/hooks/useModalDialog'
import type { GalleryTile } from '@/modules/gallery'

import { SanityImage } from '../media/SanityImage'
import { Icon } from '../ui/Icon'

interface LightboxProps {
  tiles: GalleryTile[]
  index: number | null
  onIndexChange: (index: number | null) => void
}

const CONTROL =
  'inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-bg/90 text-ink transition-colors hover:bg-white hover:text-accent'

export function Lightbox({ tiles, index, onIndexChange }: LightboxProps) {
  const current = index === null ? null : (tiles[index] ?? null)
  const dialogRef = useModalDialog(current !== null, () => onIndexChange(null))
  const hasSiblings = tiles.length > 1

  const step = (delta: number) => {
    if (index === null || tiles.length === 0) return
    onIndexChange((index + delta + tiles.length) % tiles.length)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={current ? current.title : 'Photo'}
      onKeyDown={handleKeyDown}
      className="m-auto w-[min(92vw,68.75rem)] max-w-none overflow-visible border-0 bg-transparent p-0 text-on-deep"
    >
      {/* First in the DOM so it is the first thing keyboard users reach. */}
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label="Close"
        className={`${CONTROL} absolute top-2 right-2 z-10`}
      >
        <Icon name="close" />
      </button>

      {current && (
        <figure className="flex flex-col items-center gap-4">
          {/* Sized from the photo's proportions before it loads, so the blur-up shows and the
              caption does not jump. Width and height on <img> alone would collapse to 0x0 here. */}
          <div
            className="mx-auto"
            style={{
              width: `min(100%, calc(78svh * ${current.full.width} / ${current.full.height}))`,
            }}
          >
            <SanityImage
              image={current.full}
              sizes="(min-width: 1100px) 1100px, 92vw"
              eager
              className="h-auto w-full"
            />
          </div>
          <figcaption className="flex flex-col items-center gap-1 text-center">
            <span className="font-serif text-[1.375rem] italic">{current.title}</span>
            <span
              className="text-xs tracking-[0.16em] text-on-deep-muted uppercase"
              aria-live="polite"
            >
              {current.categoryLabel}
              {hasSiblings && ` · ${(index ?? 0) + 1} of ${tiles.length}`}
            </span>
          </figcaption>
        </figure>
      )}

      {hasSiblings && (
        <>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous photo"
            className={`${CONTROL} absolute top-[calc(39svh-1.5rem)] left-2`}
          >
            <Icon name="chevronLeft" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next photo"
            className={`${CONTROL} absolute top-[calc(39svh-1.5rem)] right-2`}
          >
            <Icon name="chevronRight" />
          </button>
        </>
      )}
    </dialog>
  )
}
