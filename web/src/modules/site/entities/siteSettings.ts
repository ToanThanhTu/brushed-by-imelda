import * as z from 'zod'

import { nonEmpty, optionalText, text } from '@/lib/text'
import { whatsappHref } from '@/lib/whatsapp'

import { PrefillTopic } from '../enums'
import { prefillMessage } from '../lib/prefillMessage'
import type { SiteSettingsModel } from '../models'
import { SeoEntity } from './seo'

export interface WhatsAppChannel {
  number: string
  /** Prefilled wa.me links, precomputed so Client Components receive plain strings. */
  links: Record<PrefillTopic, `https://wa.me/${string}`>
}

export interface InstagramChannel {
  handle: string
  url: `https://www.instagram.com/${string}`
}

export interface CtaEntity {
  eyebrow: string | null
  heading: string
  text: string | null
}

export interface AvailabilityRow {
  key: string
  label: string
  value: string
}

export interface SiteSettingsEntity {
  brandPrefix: string
  artistName: string
  brandName: string
  descriptor: string
  tagline: string | null
  topline: string | null
  cta: CtaEntity | null
  whatsapp: WhatsAppChannel | null
  instagram: InstagramChannel | null
  email: string | null
  replyTime: string | null
  abn: string | null
  city: string
  region: string
  serviceAreas: string[]
  travelNote: string | null
  availability: AvailabilityRow[]
  defaultSeo: SeoEntity
}

function toWhatsApp(json: SiteSettingsModel, artistName: string): WhatsAppChannel | null {
  const number = json.whatsappNumber?.replace(/\D/g, '')
  if (!json.whatsappEnabled || !number) return null
  const link = (topic: PrefillTopic) => whatsappHref(number, prefillMessage(topic, artistName))
  return {
    number,
    links: {
      [PrefillTopic.General]: link(PrefillTopic.General),
      [PrefillTopic.Pricing]: link(PrefillTopic.Pricing),
      [PrefillTopic.Portfolio]: link(PrefillTopic.Portfolio),
    },
  }
}

// The Studio enforces both rules, but anything with API write access can skip the Studio, and
// these values become link URLs. Mirror studio/src/documents/siteSettings.ts.
const INSTAGRAM_HANDLE = /^[A-Za-z0-9._]{1,30}$/
const EmailSchema = z.email()

function toInstagram(json: SiteSettingsModel): InstagramChannel | null {
  const handle = json.instagramHandle?.trim().replace(/^@/, '')
  if (!json.instagramEnabled || !handle) return null
  if (!INSTAGRAM_HANDLE.test(handle)) {
    console.warn(`Instagram username "${handle}" is not valid, so the Instagram link is hidden.`)
    return null
  }
  return { handle, url: `https://www.instagram.com/${handle}/` }
}

function toEmail(value: string | null | undefined): string | null {
  const email = optionalText(value)
  if (!email) return null
  if (!EmailSchema.safeParse(email).success) {
    console.warn(`Email "${email}" is not valid, so the email link is hidden.`)
    return null
  }
  return email
}

function toCta(cta: SiteSettingsModel['cta']): CtaEntity | null {
  const heading = optionalText(cta?.heading)
  if (!heading) return null
  return { eyebrow: optionalText(cta?.eyebrow), heading, text: optionalText(cta?.text) }
}

export const SiteSettingsEntity = {
  fromJson(json: SiteSettingsModel): SiteSettingsEntity {
    const brandPrefix = text(json.brandPrefix)
    const artistName = text(json.artistName)
    return {
      brandPrefix,
      artistName,
      brandName: `${brandPrefix} ${artistName}`.trim(),
      descriptor: text(json.descriptor),
      tagline: optionalText(json.tagline),
      topline: optionalText(json.topline),
      cta: toCta(json.cta),
      whatsapp: toWhatsApp(json, artistName),
      instagram: toInstagram(json),
      email: toEmail(json.email),
      replyTime: optionalText(json.replyTime),
      abn: optionalText(json.abn),
      city: text(json.city),
      region: text(json.region),
      serviceAreas: nonEmpty(json.serviceAreas),
      travelNote: optionalText(json.travelNote),
      availability: (json.availability ?? []).flatMap((row) => {
        const label = optionalText(row.label)
        const value = optionalText(row.value)
        return label && value ? [{ key: row._key, label, value }] : []
      }),
      defaultSeo: SeoEntity.fromJson(json.defaultSeo),
    }
  },

  /** "Bridal Hair & Makeup Artist in Sydney | Brushed by Imelda" */
  defaultTitle(settings: SiteSettingsEntity): string {
    const lead = settings.defaultSeo.title ?? `${settings.descriptor} in ${settings.city}`
    return `${lead} | ${settings.brandName}`
  },
}
