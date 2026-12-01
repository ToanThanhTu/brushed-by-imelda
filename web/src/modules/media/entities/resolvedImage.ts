/**
 * A photo ready to render: a Sanity CDN URL with the crop, hotspot and aspect ratio already
 * applied. Plain and serialisable, so Server Components can hand it to Client Components.
 */
export interface ResolvedImage {
  src: string
  width: number
  height: number
  alt: string
  lqip: string | null
}
