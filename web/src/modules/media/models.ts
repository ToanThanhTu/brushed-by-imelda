/**
 * The shape imageFragment produces. It is a structural input contract rather than a mirror of
 * the schema: every generated query result passed to ImageEntity.fromJson is type-checked
 * against it, so a fragment change that breaks this shape fails the typecheck.
 */
export interface ImageModel {
  alt?: string | null
  crop?: { top?: number; bottom?: number; left?: number; right?: number } | null
  hotspot?: { x?: number; y?: number; width?: number; height?: number } | null
  asset?: {
    _id: string
    lqip?: string | null
    width?: number | null
    height?: number | null
  } | null
}
