import type { FaqEntity } from '../entities/contactPage'

/** schema.org FAQPage, built from the same answers shown on the Contact page. */
export function faqJsonLd(items: FaqEntity[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}
