/**
 * The only place a wa.me link is built. Stripping non-digits and encoding the text are the two
 * things that most often break these links in the wild, so neither is left to the caller.
 */
export function whatsappHref(number: string, text?: string): `https://wa.me/${string}` {
  const digits = number.replace(/\D/g, '')
  return text
    ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${digits}`
}
