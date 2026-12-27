import { useEffect, useRef, useState } from 'react'
import { Download, FileText, Maximize, Minimize, X } from 'lucide-react'
import { formatFileSize, getFileExtension } from '../../utils/fileUtils'
import { getPreviewType } from '../../utils/previewUtils'
import ImagePreview from './ImagePreview'
import PreviewMessage from './PreviewMessage'

import PdfPreview from './PdfPreview'

export default function DocumentPreview({ item, onClose, onDownload, onReady }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const readyRef = useRef(false)
  const [expanded, setExpanded] = useState(false)
  const [downloadError, setDownloadError] = useState('')
  const kind = getPreviewType(item)

  useEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    dialog.showModal()
    closeRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus()
      }
    }
  }, [])

  function handleReady() {
    if (readyRef.current) return
    readyRef.current = true
    onReady()
  }

  function handleDownload() {
    try {
      onDownload()
      setDownloadError('')
    } catch (error) {
      setDownloadError(error.message || 'Không thể tải xuống tài liệu.')
    }
  }

  const extension = getFileExtension(item.name).toUpperCase() || 'FILE'

  return (
    <dialog
      ref={dialogRef}
      aria-label="Xem trước tài liệu"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className={`fixed inset-0 m-auto overflow-hidden border-0 bg-[var(--surface)] p-0 text-[var(--text-primary)] shadow-xl backdrop:bg-black/55 ${expanded
        ? 'h-dvh max-h-none w-full max-w-none rounded-none'
        : 'h-[calc(100dvh-24px)] max-h-none w-[calc(100%-24px)] max-w-[1280px] rounded-xl'
      }`}
    >
      <div className="flex h-full min-h-0 flex-col">
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-3 py-3 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <FileText size={25} strokeWidth={1.7} className="hidden shrink-0 text-[var(--text-secondary)] sm:block" />
            <div className="min-w-0 flex-1">
              <h2 title={item.name} className="truncate text-base font-semibold sm:text-xl">{item.name}</h2>
              <p className="text-sm text-[var(--text-secondary)]">{extension} · {formatFileSize(item.size)}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" className="btn btn-secondary whitespace-nowrap" aria-label="Tải xuống"
              title="Tải xuống" disabled={!item.file} onClick={handleDownload}>
              <Download size={21} className="shrink-0" />
              <span className="hidden text-sm font-medium sm:inline">Tải xuống</span>
            </button>
            <button type="button" className="icon-btn"
              aria-label={expanded ? 'Thu về cửa sổ' : 'Toàn màn hình'}
              title={expanded ? 'Thu về cửa sổ' : 'Toàn màn hình'}
              aria-pressed={expanded}
              onClick={() => setExpanded(value => !value)}>
              {expanded ? <Minimize size={21} /> : <Maximize size={21} />}
            </button>
            <button ref={closeRef} type="button" className="icon-btn"
              aria-label="Đóng xem trước" title="Đóng (Esc)" onClick={onClose}>
              <X size={24} />
            </button>
          </div>
        </header>

        {downloadError && <p role="alert" className="shrink-0 px-4 py-2 text-sm text-[var(--danger)]">{downloadError}</p>}

        {!item.file ? (
          <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[var(--background)]">
            <PreviewMessage title="Không có nội dung tài liệu">
              Tài liệu hiện không có dữ liệu để xem trước.
            </PreviewMessage>
          </div>
        ) : kind === 'pdf' ? (
          <PdfPreview item={item} onReady={handleReady} />
        ) : kind === 'image' ? (
          <ImagePreview item={item} onReady={handleReady} />
        ) : (
          <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[var(--background)]">
            <PreviewMessage title="Chưa hỗ trợ xem trước định dạng này">
              EduDrive hiện hỗ trợ PDF và hình ảnh. Bạn có thể tải xuống để mở bằng ứng dụng phù hợp.
            </PreviewMessage>
          </div>
        )}
      </div>
    </dialog>
  )
}
