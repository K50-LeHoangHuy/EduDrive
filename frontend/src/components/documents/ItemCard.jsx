
import {
  Ellipsis,
  Star,
  Trash2,
} from 'lucide-react'

import FolderCard from '../folders/FolderCard'
import DocumentCard from './DocumentCard'

export default function ItemCard({
  item,
  viewMode,
  onOpen,
  onPreview,
  onMenu,
  originalPath,
}) {
  const isGrid = viewMode === 'grid'
  const isDeleted = Boolean(item.deletedAt)

  function handleContextMenu(event) {
    event.preventDefault()

    onMenu(item, {
      x: event.clientX,
      y: event.clientY,
    })
  }

  function handleMenuClick(event) {
    event.stopPropagation()

    const rect =
      event.currentTarget.getBoundingClientRect()

    onMenu(item, {
      x: rect.right - 260,
      y: rect.bottom + 4,
    })
  }

  return (
    <div
      onContextMenu={handleContextMenu}
      className={
        isGrid
          ? 'relative min-w-0'
          : `
            relative min-w-0
            border-b border-[var(--border)]
            last:border-b-0
          `
      }
    >
      <div
        inert={isDeleted}
        className={
          isGrid
            ? '[&>button]:w-full [&>button]:h-full'
            : 'pr-10'
        }
      >
        {item.type === 'folder' ? (
          <FolderCard
            folder={item}
            viewMode={viewMode}
            onOpen={onOpen}
          />
        ) : (
          <DocumentCard
            document={item}
            viewMode={viewMode}
            onPreview={onPreview}
          />
        )}
      </div>

      {item.favorite && !isDeleted && (
        <Star
          size={17}
          aria-label="Đã yêu thích"
          className={`
            pointer-events-none absolute
            fill-amber-400 text-amber-500
            ${
              isGrid
                ? 'right-14 top-5'
                : 'right-12 top-1/2 -translate-y-1/2'
            }
          `}
        />
      )}

      {isDeleted && (
        <div className={`
          flex items-start gap-2
          text-xs text-[var(--text-secondary)]
          ${
            isGrid
              ? 'px-2 pb-3 pt-2'
              : 'px-4 pb-3 pl-[60px]'
          }
        `}>
          <Trash2
            size={15}
            className="mt-0.5 shrink-0"
          />

          <div className="min-w-0 space-y-1">
            <p>
              Đã xóa:{' '}
              {new Date(
                item.deletedAt
              ).toLocaleString('vi-VN')}
            </p>

            {originalPath && (
              <p
                title={originalPath}
                className="break-all"
              >
                Vị trí cũ: {originalPath}
              </p>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label={`Thao tác với ${item.name}`}
        title="Thao tác"
        onClick={handleMenuClick}
        className={`
          absolute flex h-9 w-9
          items-center justify-center
          rounded-md
          text-[var(--text-secondary)]
          hover:bg-[var(--surface-active)]
          ${
            isGrid
              ? 'right-3 top-3'
              : 'right-2 top-[14px]'
          }
        `}
      >
        <Ellipsis size={22} />
      </button>
    </div>
  )
}
