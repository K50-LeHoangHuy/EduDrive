
import { Folder, ChevronRight } from 'lucide-react'

export default function FolderCard({
  folder,
  viewMode,
  onOpen,
}) {
  const date = new Date(
    folder.updatedAt
  ).toLocaleDateString('vi-VN')

  if (viewMode === 'grid') {
    return (
      <button
        type="button"
        onClick={() => onOpen(folder.id)}
        className="
          flex min-w-0 flex-col gap-3
          rounded-lg border border-[var(--border)]
          bg-[var(--surface)] p-5 text-left
          transition-colors
          hover:bg-[var(--surface-hover)]
        "
      >
        <Folder
          size={36}
          strokeWidth={1.6}
          className="text-[var(--text-secondary)]"
        />

        <span
          title={folder.name}
          className="w-full truncate font-medium"
        >
          {folder.name}
        </span>

        <span className="text-sm text-[var(--text-secondary)]">
          Thư mục
        </span>

        <span className="text-xs text-[var(--text-secondary)]">
          {date}
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(folder.id)}
      className="
        flex min-h-[64px] w-full
        items-center gap-4
        border-b border-[var(--border)]
        px-4 py-3 text-left last:border-b-0
        hover:bg-[var(--surface-hover)]
      "
    >
      <Folder
        size={28}
        strokeWidth={1.6}
        className="shrink-0 text-[var(--text-secondary)]"
      />

      <span
        title={folder.name}
        className="min-w-0 flex-1 truncate font-medium"
      >
        {folder.name}
      </span>

      <span className="
        hidden w-24 shrink-0 text-sm
        text-[var(--text-secondary)] md:block
      ">
        Thư mục
      </span>

      <span className="
        hidden w-24 shrink-0 text-sm
        text-[var(--text-secondary)] sm:block
      ">
        —
      </span>

      <span className="
        hidden w-32 shrink-0 text-sm
        text-[var(--text-secondary)] lg:block
      ">
        {date}
      </span>

      <ChevronRight
        size={20}
        className="shrink-0 text-[var(--text-secondary)]"
      />
    </button>
  )
}
