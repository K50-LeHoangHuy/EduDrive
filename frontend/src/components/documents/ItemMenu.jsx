
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

import {
  FolderOpen,
  Eye,
  Pencil,
  FolderInput,
  Star,
  Download,
  Info,
  Trash2,
  RotateCcw,
} from 'lucide-react'

export default function ItemMenu({
  item,
  position,
  onAction,
  onClose,
}) {
  const menuRef = useRef(null)

  useEffect(() => {
    menuRef.current?.focus()

    function handleOutside(event) {
      if (!menuRef.current?.contains(event.target)) {
        onClose()
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener(
      'pointerdown',
      handleOutside
    )

    document.addEventListener(
      'keydown',
      handleKeyDown
    )

    window.addEventListener('resize', onClose)
    window.addEventListener('scroll', onClose, true)

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutside
      )

      document.removeEventListener(
        'keydown',
        handleKeyDown
      )

      window.removeEventListener('resize', onClose)
      window.removeEventListener('scroll', onClose, true)
    }
  }, [onClose])

  const actions = item.deletedAt
    ? [
        {
          id: 'restore',
          label: 'Khôi phục',
          icon: RotateCcw,
        },
        {
          id: 'info',
          label: 'Thông tin chi tiết',
          icon: Info,
        },
        {
          id: 'permanent-delete',
          label: 'Xóa vĩnh viễn',
          icon: Trash2,
          danger: true,
          separator: true,
        },
      ]
    : [
        ...(item.type === 'folder'
          ? [
              {
                id: 'open',
                label: 'Mở thư mục',
                icon: FolderOpen,
              },
            ]
          : [
              {
                id: 'preview',
                label: 'Xem trước',
                icon: Eye,
              },
            ]),

        {
          id: 'rename',
          label: 'Đổi tên',
          icon: Pencil,
        },
        {
          id: 'move',
          label: 'Di chuyển',
          icon: FolderInput,
        },
        {
          id: 'favorite',
          label: item.favorite
            ? 'Bỏ yêu thích'
            : 'Thêm vào yêu thích',
          icon: Star,
        },

        ...(item.type === 'file'
          ? [
              {
                id: 'download',
                label: 'Tải xuống',
                icon: Download,
              },
            ]
          : []),

        {
          id: 'info',
          label: 'Thông tin chi tiết',
          icon: Info,
        },
        {
          id: 'trash',
          label: 'Chuyển vào thùng rác',
          icon: Trash2,
          danger: true,
          separator: true,
        },
      ]

  const width = Math.min(
    260,
    window.innerWidth - 16
  )

  const height =
    actions.length * 44 +
    actions.filter((action) => action.separator).length * 9 +
    12

  const left = Math.max(
    8,
    Math.min(
      position.x,
      window.innerWidth - width - 8
    )
  )

  const top = Math.max(
    8,
    Math.min(
      position.y,
      window.innerHeight - height - 8
    )
  )

  return createPortal(
    <div
      ref={menuRef}
      tabIndex={-1}
      aria-label="Thao tác tài liệu"
      style={{
        left,
        top,
        width,
        maxHeight: 'calc(100dvh - 16px)',
      }}
      onContextMenu={(event) =>
        event.preventDefault()
      }
      className="
        fixed z-[100] overflow-y-auto
        rounded-lg border border-[var(--border)]
        bg-[var(--surface)] p-1.5
        text-[var(--text-primary)]
        shadow-lg outline-none
      "
    >
      {actions.map((action) => {
        const Icon = action.icon

        return (
          <div key={action.id}>
            {action.separator && (
              <div className="
                my-1 border-t border-[var(--border)]
              " />
            )}

            <button
              type="button"
              onClick={() => {
                onAction(action.id, item)
                onClose()
              }}
              className={`
                flex h-11 w-full items-center
                gap-3 rounded-md px-3
                text-left text-[15px]
                hover:bg-[var(--surface-hover)]
                ${
                  action.danger
                    ? 'text-[var(--danger)]'
                    : ''
                }
              `}
            >
              <Icon
                size={19}
                strokeWidth={1.8}
                className={
                  action.danger
                    ? 'text-[var(--danger)]'
                    : action.id === 'favorite' &&
                        item.favorite
                      ? 'fill-amber-400 text-amber-500'
                      : 'text-[var(--text-secondary)]'
                }
              />

              {action.label}
            </button>
          </div>
        )
      })}
    </div>,
    document.body
  )
}
