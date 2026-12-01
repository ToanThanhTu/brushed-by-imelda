import 'server-only'

/**
 * Fetches a TrueType subset of a Google font for ImageResponse, which cannot read the woff2
 * files next/font produces. Build time only. Returns null on failure so the image still
 * renders in the default font rather than failing the build.
 */
export async function loadGoogleFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`
    const css = await (await fetch(cssUrl)).text()
    const fontUrl = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/.exec(css)?.[1]
    if (!fontUrl) throw new Error('no TrueType source in the Google Fonts response')
    const response = await fetch(fontUrl)
    if (!response.ok) throw new Error(`font request failed with ${response.status}`)
    return await response.arrayBuffer()
  } catch (error) {
    console.warn(`Could not load ${family} for a generated image; using the default font.`, error)
    return null
  }
}
