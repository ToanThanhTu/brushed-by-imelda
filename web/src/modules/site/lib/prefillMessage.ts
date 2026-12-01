import { PrefillTopic } from '../enums'

/** Short on purpose: a long prefilled message reads like a form, not a conversation. */
export function prefillMessage(topic: PrefillTopic, artistName: string): string {
  switch (topic) {
    case PrefillTopic.Pricing:
      return `Hi ${artistName}! I have a question about your services and prices.`
    case PrefillTopic.Portfolio:
      return `Hi ${artistName}! I saw your portfolio and would love to enquire about a booking.`
    case PrefillTopic.General:
      return `Hi ${artistName}! I'd like to enquire about hair and makeup.`
  }
}
