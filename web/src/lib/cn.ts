import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * Custom font sizes from globals.css (--text-*). Without registering them, tailwind-merge
 * reads `text-h2` as a colour and silently drops it when merged with `text-ink`.
 * Keep this list in step with the @theme block.
 */
const FONT_SIZES = [
  'display',
  'h1',
  'h2',
  'h3',
  'statement',
  'cta',
  'category',
  'quote',
  'serif-md',
  'lead',
  'eyebrow',
]

const twMerge = extendTailwindMerge({
  extend: { theme: { text: FONT_SIZES } },
})

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
