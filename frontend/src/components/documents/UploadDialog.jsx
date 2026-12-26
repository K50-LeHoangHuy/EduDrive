
import { useEffect, useRef, useState } from 'react'
import {
  Upload,
  CloudUpload,
  File,
  X,
  AlertCircle,
} from 'lucide-react'

import {
  MAX_FILE_SIZE,
  formatFileSize,
} from '../../utils/fileUtils'

export default function UploadDialog({
  onClose,
  onUpload,
  destination,
}) {
  const [files, setFiles] = useState([])
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)

  const dialogRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    dialog.showModal()

    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  function addFiles(incomingFiles) {
    const validFiles = []
    const errors = []

    const names = new Set(
      files.map((file) => file.name.toLowerCase())
    )

    for (const file of Array.from(incomingFiles)) {
      if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name}: vượt quá 100 MB.`)
        continue
      }

      const name = file.name.toLowerCase()

      if (names.has(name)) {
        errors.push(`${file.name}: đã được chọn.`)
        continue
      }

      names.add(name)
      validFiles.push(file)
    }

    setFiles((previous) => [
      ...previous,
      ...validFiles,
    ])

    setError(errors.join('\n'))
  }

  function removeFile(index) {
    setFiles((previous) =>
      previous.filter((_, i) => i !== index)
    )

    setError('')
  }

  function handleDrop(event) {
    event.preventDefault()
    setDragging(false)

    addFiles(event.dataTransfer.files)
  }

  function handleUpload() {
    try {
      onUpload(files)
      onClose()
    } catch (err) {
      setError(err.message)
    }
  }

  const totalSize = files.reduce(
    (sum, file) => sum + file.size,
    0
  )

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="upload-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="
        fixed inset-0 m-auto
        w-[calc(100%-32px)] max-w-[600px]
        max-h-[90dvh] overflow-auto
        rounded-xl border border-[var(--border)]
        bg-[var(--surface)] p-0
        text-[var(--text-primary)]
        shadow-xl backdrop:bg-black/40
      "
    >
      <div className="
        flex items-center justify-between
        border-b border-[var(--border)] p-5
      ">
        <div className="flex items-center gap-3">
          <Upload size={24} />

          <h2
            id="upload-dialog-title"
            className="text-xl font-semibold"
          >
            Tải tài liệu lên
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="icon-btn"
        >
          <X size={22} />
        </button>
      </div>

      <div className="space-y-4 p-5">
        <p className="text-sm text-[var(--text-secondary)]">
          Vị trí lưu: {destination}
        </p>

        <input
          ref={inputRef}
          type="file"
          multiple
          hidden
          onChange={(event) => {
            addFiles(event.target.files)
            event.target.value = ''
          }}
        />

        <div
          onDragOver={(event) => {
            event.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`
            flex flex-col items-center
            justify-center rounded-lg
            border-2 border-dashed p-8 text-center
            ${
              dragging
                ? 'border-slate-400 bg-[var(--surface-active)]'
                : 'border-[var(--border)] bg-[var(--background)]'
            }
          `}
        >
          <CloudUpload
            size={42}
            strokeWidth={1.5}
            className="text-[var(--text-secondary)]"
          />

          <p className="mt-4 font-medium">
            Kéo thả tài liệu vào đây
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Hoặc chọn tài liệu từ máy tính
          </p>

          <button
            type="button"
            onClick={() => inputRef.current.click()}
            className="btn btn-secondary mt-4"
          >
            Chọn tài liệu
          </button>

          <p className="mt-3 text-xs text-[var(--text-secondary)]">
            Tối đa 100 MB mỗi file
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="
              flex items-start gap-2
              rounded-lg border border-[var(--danger)]
              p-3 text-sm text-[var(--danger)]
            "
          >
            <AlertCircle size={19} className="shrink-0" />
            <p className="whitespace-pre-line break-all">
              {error}
            </p>
          </div>
        )}

        {files.length > 0 && (
          <div>
            <p className="mb-3 text-sm font-medium">
              {files.length} tài liệu đã chọn
            </p>

            <div className="
              max-h-[240px] overflow-y-auto
              rounded-lg border border-[var(--border)]
            ">
              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="
                    flex items-center gap-3
                    border-b border-[var(--border)]
                    p-3 last:border-b-0
                  "
                >
                  <File
                    size={26}
                    className="shrink-0 text-[var(--text-secondary)]"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-medium">
                      {file.name}
                    </p>

                    <p className="text-sm text-[var(--text-secondary)]">
                      {formatFileSize(file.size)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    aria-label={`Bỏ chọn ${file.name}`}
                    className="icon-btn shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="
        flex flex-wrap items-center justify-between
        gap-3 border-t border-[var(--border)] p-5
      ">
        <p className="text-sm text-[var(--text-secondary)]">
          Tổng: {formatFileSize(totalSize)}
        </p>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary"
          >
            Hủy
          </button>

          <button
            type="button"
            disabled={files.length === 0}
            onClick={handleUpload}
            className="btn btn-primary"
          >
            <Upload size={18} />
            Tải lên ({files.length})
          </button>
        </div>
      </div>
    </dialog>
  )
}
