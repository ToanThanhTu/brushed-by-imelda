import { ImageResponse } from 'next/og'

import { BRAND } from '@/constants/palette'
import { loadGoogleFont } from '@/lib/loadGoogleFont'
import { getSiteSettings } from '@/modules/site'

// iOS requests /apple-touch-icon.png by default; prerendered at that exact path.
export const dynamic = 'force-static'

export async function GET(): Promise<ImageResponse> {
  const settings = await getSiteSettings()
  const initial = settings.artistName.charAt(0) || 'I'
  const serif = await loadGoogleFont('Cormorant+Garamond:ital,wght@1,500', initial)

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: BRAND.accent,
        color: BRAND.bg,
        fontFamily: serif ? 'Cormorant' : undefined,
        fontStyle: 'italic',
        fontSize: 132,
      }}
    >
      {initial}
    </div>,
    {
      width: 180,
      height: 180,
      fonts: serif ? [{ name: 'Cormorant', data: serif, style: 'italic', weight: 500 }] : undefined,
    },
  )
}
