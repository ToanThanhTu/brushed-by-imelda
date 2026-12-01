/**
 * Headings in the CMS mark italic words with asterisks: "Made for your *moment*".
 * Parsing into text segments keeps this XSS-safe; nothing is ever injected as HTML.
 */
const EMPHASIS = /(\*[^*\n]+\*)/g

export interface TextSegment {
  text: string
  emphasis: boolean
}

export function splitEmphasis(text: string): TextSegment[] {
  return text
    .split(EMPHASIS)
    .filter((part) => part !== '')
    .map((part) =>
      part.length > 2 && part.startsWith('*') && part.endsWith('*')
        ? { text: part.slice(1, -1), emphasis: true }
        : { text: part, emphasis: false },
    )
}

/** Plain text for places that cannot show italics: page titles, aria labels, JSON-LD. */
export function stripEmphasis(text: string): string {
  return text.replace(EMPHASIS, (match) => match.slice(1, -1))
}
