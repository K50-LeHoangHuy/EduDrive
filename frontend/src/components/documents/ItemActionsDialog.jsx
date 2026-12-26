
import { useEffect, useRef, useState } from 'react'

import {
  X,
  Folder,
  FolderRoot,
  Pencil,
  FolderInput,
  Info,
} from 'lucide-react'

import {
  formatFileSize,
  getFileExtension,
} from '../../utils/fileUtils'

const dialogConfig = {
  rename: {
    title: 'Đổi tên',
    icon: Pencil,
  },
  move: {
    title: 'Di chuyển',
    icon: FolderInput,
  },
  info: {
    title: 'Thông tin chi tiết',
    icon: Info,
  },
}

export default function ItemActionsDialog({
  action,
  item,
  items,
  descendantIds,
  onRename,
  onMove,
  onClose,
}) {
  const dialogRef = useRef(null)

  const extension =
    item.type === 'file'
      ? getFileExtension(item.name)
      : ''

  const suffix = extension
    ? item.name.slice(-extension.length - 1)
    : ''

  const [name, setName] = useState(
    suffix
      ? item.name.slice(0, -suffix.length)
      : item.name
  )

  const [targetId, setTargetId] = useState(
    item.parentId
  )

  const [error, setError] = useState('')

  const config = dialogConfig[action]
  const Icon = config.icon

  const libraryName =
    item.space === 'shared'
      ? 'Thư viện chung'
      : 'Tài liệu của tôi'

  useEffect(() => {
    const dialog = dialogRef.current

    dialog.showModal()

    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  function getPath(folderId) {
    const names = []
    const visited = new Set()

    let current = items.find(
      (entry) => entry.id === folderId
    )

    while (current && !visited.has(current.id)) {
      visited.add(current.id)
      names.unshift(current.name)

      current = items.find(
        (entry) => entry.id === current.parentId
      )
    }

    return [libraryName, ...names].join(' / ')
  }

  const availableFolders = items
    .filter(
      (entry) =>
        entry.type === 'folder' &&
        entry.space === item.space &&
        !entry.deletedAt &&
        entry.id !== item.id &&
        !descendantIds.has(entry.id)
    )
    .sort((a, b) =>
      getPath(a.id).localeCompare(
        getPath(b.id),
        'vi'
      )
    )

  function handleSubmit(event) {
    event.preventDefault()

    try {
      if (action === 'rename') {
        if (!name.trim()) {
          throw new Error('Vui lòng nhập tên.')
        }

        onRename(
          item.id,
          name.trim() + suffix
        )
      }

      if (action === 'move') {
        onMove(item.id, targetId)
      }

      onClose()
    } catch (err) {
      setError(err.message)
    }
  }

  function formatDate(value) {
    return value
      ? new Date(value).toLocaleString('vi-VN')
      : 'Chưa có'
  }

  const infoRows = [
    ['Tên', item.name],
    [
      'Loại',
      item.type === 'folder'
        ? 'Thư mục'
        : extension.toUpperCase() || 'File',
    ],
    [
      'Dung lượng',
      item.type === 'folder'
        ? formatFileSize(
            items
              .filter(
                (entry) =>
                  descendantIds.has(entry.id) &&
                  entry.type === 'file' &&
                  !entry.deletedAt
              )
              .reduce(
                (sum, entry) => sum + entry.size,
                0
              )
          )
        : formatFileSize(item.size),
    ],
    ['Vị trí', getPath(item.parentId)],
    ['Ngày tạo', formatDate(item.createdAt)],
    [
      'Cập nhật lần cuối',
      formatDate(item.updatedAt),
    ],
    [
      'Truy cập lần cuối',
      formatDate(item.accessedAt),
    ],
    [
      'Yêu thích',
      item.favorite ? 'Có' : 'Không',
    ],
  ]

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="item-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="
        fixed inset-0 m-auto
        w-[calc(100%-32px)] max-w-[520px]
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
            <Icon size={23} />

            <h2
              id="item-dialog-title"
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
          {action === 'rename' && (
            <>
              <label
                htmlFor="new-item-name"
                className="block font-medium"
              >
                Tên mới
              </label>

              <div className="
                flex items-center gap-2
                rounded-lg border border-[var(--border)]
                bg-[var(--background)] px-3
              ">
                <input
                  id="new-item-name"
                  autoFocus
                  value={name}
                  maxLength={
                    item.type === 'folder'
                      ? 100
                      : 255 - suffix.length
                  }
                  onChange={(event) => {
                    setName(event.target.value)
                    setError('')
                  }}
                  className="
                    h-12 min-w-0 flex-1
                    bg-transparent outline-none
                  "
                />

                {suffix && (
                  <span className="
                    text-sm
                    text-[var(--text-secondary)]
                  ">
                    {suffix}
                  </span>
                )}
              </div>

              {suffix && (
                <p className="
                  text-sm
                  text-[var(--text-secondary)]
                ">
                  Phần mở rộng của file được giữ nguyên.
                </p>
              )}
            </>
          )}

          {action === 'move' && (
            <>
              <p className="break-all font-medium">
                {item.name}
              </p>

              <p className="
                text-sm
                text-[var(--text-secondary)]
              ">
                Chọn thư mục đích
              </p>

              <div className="
                max-h-72 overflow-y-auto
                rounded-lg border border-[var(--border)]
              ">
                <button
                  type="button"
                  onClick={() => {
                    setTargetId(null)
                    setError('')
                  }}
                  className={`
                    flex min-h-12 w-full
                    items-center gap-3 px-3
                    text-left
                    hover:bg-[var(--surface-hover)]
                    ${
                      targetId === null
                        ? 'bg-[var(--surface-active)]'
                        : ''
                    }
                  `}
                >
                  <FolderRoot
                    size={21}
                    className="shrink-0"
                  />

                  <span className="flex-1">
                    {libraryName}
                  </span>

                  {targetId === null && (
                    <span className="text-xs">
                      Đã chọn
                    </span>
                  )}
                </button>

                {availableFolders.map((folder) => (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => {
                      setTargetId(folder.id)
                      setError('')
                    }}
                    className={`
                      flex min-h-12 w-full
                      items-center gap-3
                      border-t border-[var(--border)]
                      px-3 py-2 text-left
                      hover:bg-[var(--surface-hover)]
                      ${
                        targetId === folder.id
                          ? 'bg-[var(--surface-active)]'
                          : ''
                      }
                    `}
                  >
                    <Folder
                      size={21}
                      className="shrink-0"
                    />

                    <span className="
                      min-w-0 flex-1 break-all text-sm
                    ">
                      {getPath(folder.id)}
                    </span>

                    {targetId === folder.id && (
                      <span className="text-xs">
                        Đã chọn
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <p className="
                break-all text-sm
                text-[var(--text-secondary)]
              ">
                Vị trí đích: {getPath(targetId)}
              </p>
            </>
          )}

          {action === 'info' && (
            <dl className="space-y-3">
              {infoRows.map(([label, value]) => (
                <div
                  key={label}
                  className="
                    grid grid-cols-[120px_minmax(0,1fr)]
                    gap-3 border-b border-[var(--border)]
                    pb-3 last:border-b-0
                  "
                >
                  <dt className="
                    text-sm
                    text-[var(--text-secondary)]
                  ">
                    {label}
                  </dt>

                  <dd className="break-all text-sm font-medium">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {error && (
            <p
              role="alert"
              className="text-sm text-[var(--danger)]"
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
            {action === 'info' ? 'Đóng' : 'Hủy'}
          </button>

          {action !== 'info' && (
            <button
              type="submit"
              disabled={
                action === 'rename'
                  ? !name.trim()
                  : targetId === item.parentId
              }
              className="btn btn-primary"
            >
              {action === 'rename'
                ? 'Lưu thay đổi'
                : 'Di chuyển'}
            </button>
          )}
        </div>
      </form>
    </dialog>
  )
}
