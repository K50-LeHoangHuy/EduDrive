
import { useEffect, useRef, useState } from 'react'
import { FolderPlus, X } from 'lucide-react'

export default function CreateFolderDialog({
  onClose,
  onCreate,
}) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    dialog.showModal()

    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  function handleSubmit(event) {
    event.preventDefault()

    try {
      onCreate(name)
      onClose()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="folder-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="
        fixed inset-0 m-auto
        w-[calc(100%-32px)] max-w-[460px]
        rounded-xl border border-[var(--border)]
        bg-[var(--surface)] p-0
        text-[var(--text-primary)]
        shadow-xl backdrop:bg-black/40
      "
    >
      <form onSubmit={handleSubmit}>
        <div className="
          flex items-center justify-between
          border-b border-[var(--border)] p-5
        ">
          <div className="flex items-center gap-3">
            <FolderPlus size={24} />

            <h2
              id="folder-dialog-title"
              className="text-xl font-semibold"
            >
              Tạo thư mục mới
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="icon-btn"
            aria-label="Đóng"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-5">
          <label
            htmlFor="folder-name"
            className="mb-2 block font-medium"
          >
            Tên thư mục
          </label>

          <input
            id="folder-name"
            autoFocus
            value={name}
            maxLength={100}
            onChange={(event) => {
              setName(event.target.value)
              setError('')
            }}
            placeholder="Nhập tên thư mục..."
            className="
              h-12 w-full rounded-lg
              border border-[var(--border)]
              bg-[var(--background)] px-4
              outline-none focus:border-slate-400
            "
          />

          {error && (
            <p
              role="alert"
              className="mt-2 text-sm text-[var(--danger)]"
            >
              {error}
            </p>
          )}
        </div>

        <div className="
          flex justify-end gap-3
          border-t border-[var(--border)] p-5
        ">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary"
          >
            Hủy
          </button>

          <button
            type="submit"
            disabled={!name.trim()}
            className="btn btn-primary"
          >
            Tạo thư mục
          </button>
        </div>
      </form>
    </dialog>
  )
}
