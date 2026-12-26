
import { Ellipsis, Star } from 'lucide-react'

import FolderCard from '../folders/FolderCard'
import DocumentCard from './DocumentCard'

export default function ItemCard({
  item,
  viewMode,
  onOpen,
  onMenu,
}) {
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
      x: rect.right - 240,
      y: rect.bottom + 4,
    })
  }

  const isGrid = viewMode === 'grid'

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
          />
        )}
      </div>

      {item.favorite && (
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
              : 'right-2 top-1/2 -translate-y-1/2'
          }
        `}
      >
        <Ellipsis size={22} />
      </button>
    </div>
  )
}
