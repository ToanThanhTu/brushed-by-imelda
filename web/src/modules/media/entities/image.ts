import type { ImageModel } from '../models'

export interface ImageCrop {
  top: number
  bottom: number
  left: number
  right: number
}

export interface ImageHotspot {
  x: number
  y: number
  width: number
  height: number
}

export interface ImageEntity {
  assetId: string
  alt: string
  width: number
  height: number
  lqip: string | null
  crop: ImageCrop | null
  hotspot: ImageHotspot | null
}

function toCrop(crop: ImageModel['crop']): ImageCrop | null {
  if (!crop) return null
  return {
    top: crop.top ?? 0,
    bottom: crop.bottom ?? 0,
    left: crop.left ?? 0,
    right: crop.right ?? 0,
  }
}

function toHotspot(hotspot: ImageModel['hotspot']): ImageHotspot | null {
  if (hotspot?.x === undefined || hotspot.y === undefined) return null
  return { x: hotspot.x, y: hotspot.y, width: hotspot.width ?? 1, height: hotspot.height ?? 1 }
}

export const ImageEntity = {
  /** Null when no photo has been uploaded yet, so the frame can show its tone instead. */
  fromJson(json: ImageModel | null | undefined): ImageEntity | null {
    const asset = json?.asset
    if (!asset?._id || !asset.width || !asset.height) return null
    return {
      assetId: asset._id,
      alt: json?.alt?.trim() ?? '',
      width: asset.width,
      height: asset.height,
      lqip: asset.lqip ?? null,
      crop: toCrop(json?.crop),
      hotspot: toHotspot(json?.hotspot),
    }
  },

  /** Width over height of the photo after Imelda's crop, for showing it uncropped. */
  aspectRatio(image: ImageEntity): number {
    const crop = image.crop ?? { top: 0, bottom: 0, left: 0, right: 0 }
    const width = image.width * (1 - crop.left - crop.right)
    const height = image.height * (1 - crop.top - crop.bottom)
    return width > 0 && height > 0 ? width / height : image.width / image.height
  },
}
