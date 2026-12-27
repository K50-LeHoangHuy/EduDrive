import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react'
import { clampZoom, MAX_ZOOM, MIN_ZOOM, ZOOM_STEP } from '../../utils/previewUtils'

export default function PreviewToolbar({
  zoom,
  onZoomChange,
  pageNumber,
  pageCount,
  onPageChange,
  disabled = false,
}) {
  return (
    <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-5 gap-y-1 border-b border-[var(--border)] bg-[var(--surface)] px-2 py-2">
      {pageCount > 0 && (
        <div className="flex items-center gap-2">
          <button type="button" className="icon-btn" aria-label="Trang trước"
            title="Trang trước" disabled={pageNumber <= 1}
            onClick={() => onPageChange(pageNumber - 1)}>
            <ChevronLeft size={22} />
          </button>
          <span aria-live="polite" className="min-w-[78px] text-center text-sm font-medium tabular-nums">
            {pageNumber} / {pageCount}
          </span>
          <button type="button" className="icon-btn" aria-label="Trang sau"
            title="Trang sau" disabled={pageNumber >= pageCount}
            onClick={() => onPageChange(pageNumber + 1)}>
            <ChevronRight size={22} />
          </button>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button type="button" className="icon-btn" aria-label="Thu nhỏ"
          title="Thu nhỏ" disabled={disabled || zoom <= MIN_ZOOM}
          onClick={() => onZoomChange(clampZoom(zoom - ZOOM_STEP))}>
          <Minus size={21} />
        </button>
        <button type="button" aria-label="Đặt lại thu phóng"
          title="Đặt lại về 100%" disabled={disabled}
          className="min-h-[42px] min-w-[72px] rounded-md text-sm font-medium tabular-nums hover:bg-[var(--surface-hover)]"
          onClick={() => onZoomChange(100)}>
          {zoom}%
        </button>
        <button type="button" className="icon-btn" aria-label="Phóng to"
          title="Phóng to" disabled={disabled || zoom >= MAX_ZOOM}
          onClick={() => onZoomChange(clampZoom(zoom + ZOOM_STEP))}>
          <Plus size={21} />
        </button>
      </div>
    </div>
  )
}
