import * as z from 'zod'

import { todayIso } from '@/lib/formatDate'
// Enums are the client-safe part of a module; the barrel pulls in server-only code.
import { SERVICE_TYPES } from '@/modules/services/enums'

// The CSP has no 'unsafe-eval'. Zod probes `new Function` to decide whether to JIT its parsers,
// and that probe is reported as a CSP violation even though Zod catches it. Skip the probe.
z.config({ jitless: true })

/**
 * The fields Imelda's own vendor listing asks enquirers to send: date, location, ready-by time,
 * hair/makeup requirements and party size. No email or phone: the message arrives on WhatsApp
 * or by email, so she already has the sender's contact details.
 */
export const EnquiryFormSchema = z.object({
  name: z.string().trim().min(1, 'Please tell me your name.').max(100, 'Please shorten your name.'),
  service: z.string().min(1, 'Please choose a service.'),
  serviceType: z.enum(SERVICE_TYPES, { error: 'Please choose hair, makeup or both.' }),
  eventDate: z
    .string()
    .min(1, 'Please choose your date.')
    .refine((date) => date >= todayIso(), 'That date has already passed.'),
  readyBy: z.string(),
  location: z.string().trim().max(120, 'Please shorten the location.'),
  people: z
    .string()
    .trim()
    .regex(/^[1-9]\d?$/, 'Please enter a number from 1 to 99.'),
  message: z.string().trim().max(1000, 'Please keep your note under 1,000 characters.'),
})

export type EnquiryFormValues = z.infer<typeof EnquiryFormSchema>
