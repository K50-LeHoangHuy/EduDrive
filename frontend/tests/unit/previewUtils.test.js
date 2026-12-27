import { describe, expect, it } from 'vitest'
import {
  clampZoom,
  getCanvasRatio,
  getPreviewMimeType,
  getPreviewScale,
  getPreviewType,
} from '../../src/utils/previewUtils'

describe('Nhận diện tài liệu xem trước', () => {
  it.each([
    ['bai-giang.PDF', 'application/pdf'],
    ['anh.JPG', 'image/jpeg'],
    ['anh.jpeg', 'image/jpeg'],
    ['anh.png', 'image/png'],
    ['anh.webp', 'image/webp'],
    ['anh.gif', 'image/gif'],
    ['anh.bmp', 'image/bmp'],
  ])('Nhận diện %s', (name, mime) => {
    expect(getPreviewMimeType(name)).toBe(mime)
  })

  it.each(['file.docx', 'file.pptx', 'file.xlsx', 'file.svg', 'file.html', 'file', 'file.constructor'])(
    'Không hỗ trợ %s', name => {
      expect(getPreviewMimeType(name)).toBeNull()
      expect(getPreviewType({ type: 'file', name })).toBe('unsupported')
    },
  )

  it('Nhận diện PDF đang hoạt động', () => {
    expect(getPreviewType({ type: 'file', name: 'a.pdf' })).toBe('pdf')
  })

  it('Nhận diện ảnh đang hoạt động', () => {
    expect(getPreviewType({ type: 'file', name: 'a.png' })).toBe('image')
  })

  it('Không xem trước thư mục, file đã xóa hoặc mục không tồn tại', () => {
    expect(getPreviewType({ type: 'folder', name: 'a.pdf' })).toBeNull()
    expect(getPreviewType({ type: 'file', name: 'a.pdf', deletedAt: 'now' })).toBeNull()
    expect(getPreviewType(null)).toBeNull()
  })
})

describe('Thu phóng và giới hạn canvas', () => {
  it.each([[0, 50], [50, 50], [125, 125], [200, 200], [250, 200], [NaN, 100]])(
    'Giới hạn mức zoom %s thành %s', (value, expected) => {
      expect(clampZoom(value)).toBe(expected)
    },
  )

  it('100% không phóng lớn hơn kích thước gốc', () => {
    expect(getPreviewScale(400, 800)).toBe(1)
  })
  it('100% vừa chiều rộng trên màn hình nhỏ', () => {
    expect(getPreviewScale(800, 400)).toBe(0.5)
  })
  it('Áp dụng zoom sau khi tính chiều rộng vừa màn hình', () => {
    expect(getPreviewScale(800, 400, 200)).toBe(1)
  })
  it('Chưa có kích thước thì chưa hiển thị', () => {
    expect(getPreviewScale(0, 400)).toBe(0)
    expect(getPreviewScale(800, 0)).toBe(0)
  })
  it('Canvas thông thường tận dụng màn hình HiDPI tối đa 2x', () => {
    expect(getCanvasRatio(600, 800, 3)).toBe(2)
  })
  it('Canvas lớn không vượt 16 triệu pixel và 8192px mỗi chiều', () => {
    const width = 10000
    const height = 12000
    const ratio = getCanvasRatio(width, height, 2)
    expect(width * ratio).toBeLessThanOrEqual(8192)
    expect(height * ratio).toBeLessThanOrEqual(8192)
    expect(width * height * ratio ** 2).toBeLessThanOrEqual(16_000_001)
  })
})
