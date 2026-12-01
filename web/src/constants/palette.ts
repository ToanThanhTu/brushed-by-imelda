/** Placeholder fills for photo frames while a photo has not been uploaded yet. */
export const TONES = {
  porcelain: '#f3e4d9',
  ivory: '#ead3c2',
  sand: '#d9b79c',
  honey: '#c4916a',
  blush: '#e5b3aa',
  rose: '#c98088',
  berry: '#8c3f52',
  champagne: '#e9d5b5',
  bronze: '#a9784f',
  linen: '#ebdfd6',
} as const

/** Cycled through for grids, so neighbouring empty frames never share a colour. */
const TONE_CYCLE: readonly string[] = [
  TONES.ivory,
  TONES.rose,
  TONES.bronze,
  TONES.sand,
  TONES.champagne,
  TONES.blush,
]

export function toneAt(index: number): string {
  return TONE_CYCLE[index % TONE_CYCLE.length] ?? TONES.linen
}

/** The foundation shade range shown as round makeup pans. Decorative, not CMS content. */
export const SKIN_SWATCHES = [
  { label: 'Porcelain', tone: '#f4e1d4' },
  { label: 'Fair', tone: '#ebcdb9' },
  { label: 'Light', tone: '#ddb497' },
  { label: 'Light medium', tone: '#cfa07f' },
  { label: 'Medium', tone: '#bd8a65' },
  { label: 'Tan', tone: '#a8744f' },
  { label: 'Deep tan', tone: '#8c5a3c' },
  { label: 'Deep', tone: '#6e4430' },
  { label: 'Rich', tone: '#553326' },
  { label: 'Ebony', tone: '#3e251c' },
] as const

/** Blush, lip and highlight shades used as a small ornament. */
export const ACCENT_SWATCHES = ['#e5b3aa', '#c98088', '#8c3f52', '#e9d5b5', '#a9784f']

/**
 * Core brand colours as plain values, for places CSS variables cannot reach: generated
 * images, the theme-color meta tag. Mirrors the @theme block in app/globals.css.
 */
export const BRAND = {
  bg: '#f5eee8',
  ink: '#2e2220',
  muted: '#6b5650',
  lineStrong: '#cdbbb0',
  accent: '#7a4a57',
} as const
