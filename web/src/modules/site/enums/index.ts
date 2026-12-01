/**
 * ACMA reserves 0491 570 006 to 0491 570 156 for fictitious use, so this placeholder can never
 * message a real person. Mirrored in studio/src/lib/constants.ts; keep them in step.
 */
export const PLACEHOLDER_WHATSAPP_NUMBER = '61491570006'

/** Context-matched WhatsApp openers: a link on the prices page asks about prices, and so on. */
export const PrefillTopic = {
  General: 'general',
  Pricing: 'pricing',
  Portfolio: 'portfolio',
} as const
export type PrefillTopic = (typeof PrefillTopic)[keyof typeof PrefillTopic]
