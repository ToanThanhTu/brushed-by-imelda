/**
 * Structured data for search engines. "<" is escaped so CMS text can never close the script
 * element early; this is the pattern Next.js documents for JSON-LD, and the data comes from
 * our own CMS, never from visitors. Not blocked by the CSP: it is data, never executed.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
