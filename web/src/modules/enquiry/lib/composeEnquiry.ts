import { formatIsoDateAu } from '@/lib/formatDate'
import { SERVICE_TYPE_LABELS } from '@/modules/services/enums'

import type { EnquiryFormValues } from '../factories'

/**
 * Turns the form into a short, scannable WhatsApp or email message. Dates are DD/MM/YYYY
 * because the reader is Australian; empty optional fields are left out entirely.
 */
export function composeEnquiry(values: EnquiryFormValues, artistName: string): string {
  const lines = [
    `Hi ${artistName}! I'd like to enquire about a booking.`,
    '',
    `Name: ${values.name}`,
    `Service: ${values.service}`,
    `Looking for: ${SERVICE_TYPE_LABELS[values.serviceType]}`,
    `Date: ${formatIsoDateAu(values.eventDate)}`,
    values.readyBy ? `Ready by: ${values.readyBy}` : null,
    values.location ? `Location: ${values.location}` : null,
    `People: ${Number(values.people)}`,
    values.message ? `\nNotes: ${values.message}` : null,
  ]
  return lines.filter((line): line is string => line !== null).join('\n')
}
