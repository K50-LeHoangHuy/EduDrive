
import { useEffect, useRef, useState } from 'react'

import {
  Trash2,
  RotateCcw,
  AlertTriangle,
  X,
} from 'lucide-react'

export default function TrashConfirmDialog({
  action,
  item,
  trashCount = 0,
  onConfirm,
  onClose,
}) {
  const dialogRef = useRef(null)
  const [error, setError] = useState('')

  const isDangerous =
    action === 'permanent-delete' ||
    action === 'empty-trash'

  const configs = {
    trash: {
      title: 'Chuyển vào thùng rác',
      icon: Trash2,
      description:
        'Tài liệu sẽ được chuyển vào thùng rác. ' +
        'Bạn có thể khôi phục lại khi cần.',
      button: 'Chuyển vào thùng rác',
    },

    restore: {
      title: 'Khôi phục tài liệu',
      icon: RotateCcw,
      description:
        'Tài liệu sẽ được khôi phục về vị trí ban đầu. ' +
        'Nếu thư mục chứa không còn khả dụng, ' +
        'tài liệu sẽ được đưa về thư mục gốc.',
      button: 'Khôi phục',
    },

    'permanent-delete': {
      title: 'Xóa vĩnh viễn',
      icon: AlertTriangle,
      description:
        'Tài liệu và toàn bộ nội dung bên trong ' +
        'sẽ bị xóa vĩnh viễn. ' +
        'Bạn không thể hoàn tác thao tác này.',
      button: 'Xóa vĩnh viễn',
    },

    'empty-trash': {
      title: 'Làm trống thùng rác',
      icon: AlertTriangle,
      description:
        `Tất cả ${trashCount} mục trong thùng rác ` +
        'và nội dung bên trong sẽ bị xóa vĩnh viễn. ' +
        'Bạn không thể khôi phục lại dữ liệu.',
      button: 'Làm trống thùng rác',
    },
  }

  const config = configs[action]
  const Icon = config.icon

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
      onConfirm()
      onClose()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="trash-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="
        fixed inset-0 m-auto
        w-[calc(100%-32px)] max-w-[500px]
        max-h-[90dvh] overflow-auto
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
            <Icon
              size={23}
              className={
                isDangerous
                  ? 'text-[var(--danger)]'
                  : 'text-[var(--text-secondary)]'
              }
            />

            <h2
              id="trash-dialog-title"
              className="text-xl font-semibold"
            >
              {config.title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Đóng"
            onClick={onClose}
            className="icon-btn"
          >
            <X size={22} />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {item && (
            <div className="
              break-all rounded-lg
              border border-[var(--border)]
              bg-[var(--background)]
              p-3 font-medium
            ">
              {item.name}
            </div>
          )}

          <p className="
            text-[15px] leading-relaxed
            text-[var(--text-secondary)]
          ">
            {config.description}
          </p>

          {item?.type === 'folder' &&
            action === 'trash' && (
              <p className="
                text-sm text-[var(--text-secondary)]
              ">
                Các thư mục con và tài liệu bên trong
                cũng sẽ được chuyển vào thùng rác.
              </p>
            )}

          {error && (
            <p
              role="alert"
              className="
                text-sm text-[var(--danger)]
              "
            >
              {error}
            </p>
          )}
        </div>

        <div className="
          flex flex-wrap justify-end gap-3
          border-t border-[var(--border)] p-5
        ">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="btn btn-secondary"
          >
            Hủy
          </button>

          <button
            type="submit"
            className={
              isDangerous
                ? 'btn bg-red-700 text-white hover:bg-red-800'
                : 'btn btn-primary'
            }
          >
            {config.button}
          </button>
        </div>
      </form>
    </dialog>
  )
}
