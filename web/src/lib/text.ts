/** Trimmed text, or an empty string when the CMS field is empty. */
export function text(value: string | null | undefined): string {
  return value?.trim() ?? ''
}

/** Trimmed text, or null when empty, so optional sections can hide themselves. */
export function optionalText(value: string | null | undefined): string | null {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

/** Splits a multi-line CMS field into paragraphs on blank lines. */
export function paragraphs(value: string | null | undefined): string[] {
  return text(value)
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
}

/** Drops empty strings from a CMS list. */
export function nonEmpty(values: (string | null | undefined)[] | null | undefined): string[] {
  return (values ?? []).map(text).filter(Boolean)
}
