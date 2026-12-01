import { Fragment } from 'react'

import { splitEmphasis } from '@/lib/emphasis'

/** Renders "Made for your *moment*" with the starred word in italics. */
export function Emphasis({ text }: { text: string }) {
  return (
    <>
      {splitEmphasis(text).map((segment, index) =>
        segment.emphasis ? (
          <em key={index}>{segment.text}</em>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        ),
      )}
    </>
  )
}
