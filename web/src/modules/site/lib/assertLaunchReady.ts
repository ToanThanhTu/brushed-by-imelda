import { PLACEHOLDER_WHATSAPP_NUMBER } from '../enums'
import type { SiteSettingsEntity } from '../entities/siteSettings'

let warned = false

/** A live site with a dead contact link is worse than no site, so production refuses it. */
export function assertLaunchReady(settings: SiteSettingsEntity, strict: boolean): void {
  if (settings.whatsapp?.number !== PLACEHOLDER_WHATSAPP_NUMBER) return

  const message =
    'The WhatsApp number in Site settings is still the placeholder. ' +
    'Replace it with the real number before deploying to production.'

  if (strict) throw new Error(message)
  if (!warned) console.warn(message)
  warned = true
}
