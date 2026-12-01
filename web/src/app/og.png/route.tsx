import { ImageResponse } from 'next/og'

import { ACCENT_SWATCHES, BRAND } from '@/constants/palette'
import { loadGoogleFont } from '@/lib/loadGoogleFont'
import { getSiteSettings } from '@/modules/site'

// Prerendered to out/og.png. A route named og.png, rather than Next's opengraph-image
// convention, keeps the .png extension in a static export, so hosts send image/png.
export const dynamic = 'force-static'

/** The fallback sharing card, used until Imelda uploads a photo under "Search & sharing". */
export async function GET(): Promise<ImageResponse> {
  const settings = await getSiteSettings()
  const serif = await loadGoogleFont('Cormorant+Garamond:ital,wght@1,500', settings.artistName)
  const rule = { width: 80, height: 1, background: BRAND.lineStrong }

  // ImageResponse renders inline styles only; class names are ignored.
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
        background: BRAND.bg,
        color: BRAND.ink,
      }}
    >
      <div
        style={{
          fontSize: 22,
          letterSpacing: '0.34em',
          textTransform: 'uppercase',
          color: BRAND.muted,
        }}
      >
        {settings.brandPrefix}
      </div>
      <div
        style={{
          fontFamily: serif ? 'Cormorant' : undefined,
          fontStyle: 'italic',
          fontSize: 168,
          lineHeight: 1,
        }}
      >
        {settings.artistName}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 8 }}>
        <div style={rule} />
        {ACCENT_SWATCHES.map((color) => (
          <div
            key={color}
            style={{ width: 16, height: 16, borderRadius: 999, background: color }}
          />
        ))}
        <div style={rule} />
      </div>
      <div
        style={{
          fontSize: 26,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: BRAND.accent,
        }}
      >
        {`${settings.descriptor} · ${settings.city}`}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: serif ? [{ name: 'Cormorant', data: serif, style: 'italic', weight: 500 }] : undefined,
    },
  )
}
