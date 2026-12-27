import { getFileExtension } from './fileUtils'

const previewMimeTypes = {
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  bmp: 'image/bmp',
}

export const MIN_ZOOM = 50
export const MAX_ZOOM = 200
export const ZOOM_STEP = 25

export function getPreviewMimeType(name) {
  const extension = getFileExtension(name)
  return Object.hasOwn(previewMimeTypes, extension)
    ? previewMimeTypes[extension]
    : null
}

export function getPreviewType(item) {
  if (!item || item.type !== 'file' || item.deletedAt) return null
  const mime = getPreviewMimeType(item.name)
  if (mime === 'application/pdf') return 'pdf'
  if (mime?.startsWith('image/')) return 'image'
  return 'unsupported'
}

export function clampZoom(value) {
  if (!Number.isFinite(value)) return 100
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value))
}

// 100% = chiều rộng vừa với vùng xem, không vượt kích thước gốc.
export function getPreviewScale(naturalWidth, availableWidth, zoom = 100) {
  if (!(naturalWidth > 0) || !(availableWidth > 0)) return 0
  return Math.min(1, availableWidth / naturalWidth) * clampZoom(zoom) / 100
}

// Giới hạn bộ nhớ canvas, kể cả khi PDF có kích thước trang rất lớn.
export function getCanvasRatio(width, height, devicePixelRatio = 1) {
  if (!(width > 0) || !(height > 0)) return 1
  return Math.min(
    Math.max(1, devicePixelRatio || 1),
    2,
    8192 / width,
    8192 / height,
    Math.sqrt(16_000_000 / (width * height)),
  )
}
