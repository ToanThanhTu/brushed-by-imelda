import 'server-only'

/** "[PRICE]", "[24 hours]", "[Your story]": the seed content's marker for unconfirmed facts. */
const PLACEHOLDER = /\[[^[\]\n]{1,80}\]/

const SKIPPED_KEYS = new Set(['lqip', '_id', '_key', '_ref', '_type'])

export function findPlaceholders(value: unknown, path = '', found: string[] = []): string[] {
  if (typeof value === 'string') {
    const match = PLACEHOLDER.exec(value)
    if (match) found.push(`${path || '(root)'}: ${match[0]}`)
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => findPlaceholders(item, `${path}[${index}]`, found))
  } else if (value !== null && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      if (!SKIPPED_KEYS.has(key)) findPlaceholders(item, path ? `${path}.${key}` : key, found)
    }
  }
  return found
}

const warned = new Set<string>()

/**
 * Production builds fail while placeholder content remains, so it can never ship silently.
 * Other builds warn once per placeholder, so previews still work while content is in progress.
 */
export function assertNoPlaceholders(value: unknown, strict: boolean): void {
  const found = findPlaceholders(value)
  if (found.length === 0) return

  if (strict) {
    throw new Error(
      `Placeholder content is still in the CMS:\n  ${found.join('\n  ')}\n\n` +
        'Replace these in the Studio, then publish again.',
    )
  }

  const fresh = found.filter((entry) => !warned.has(entry))
  fresh.forEach((entry) => warned.add(entry))
  if (fresh.length > 0)
    console.warn(`Placeholder content (fine outside production):\n  ${fresh.join('\n  ')}`)
}
