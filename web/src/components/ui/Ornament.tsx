import { ACCENT_SWATCHES } from '@/constants/palette'

import { Swatches } from './Swatches'

/** Rule, pans, rule: the flourish under each page heading. */
export function Ornament() {
  return (
    <div className="mt-3 flex items-center gap-3.5" aria-hidden="true">
      <span className="h-px w-16 bg-line-strong" />
      <Swatches colors={ACCENT_SWATCHES} size={10} />
      <span className="h-px w-16 bg-line-strong" />
    </div>
  )
}
