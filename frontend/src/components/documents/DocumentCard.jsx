
import {
  File,
  FileText,
  FileSpreadsheet,
  Presentation,
  Image,
  FileArchive,
} from 'lucide-react'

import {
  formatFileSize,
  getFileCategory,
  getFileExtension,
} from '../../utils/fileUtils'

const fileStyles = {
  pdf: {
    icon: FileText,
    color: '#dc2626',
  },
  word: {
    icon: FileText,
    color: '#3b82f6',
  },
  excel: {
    icon: FileSpreadsheet,
    color: '#16a34a',
  },
  powerpoint: {
    icon: Presentation,
    color: '#ea580c',
  },
  image: {
    icon: Image,
    color: '#8b5cf6',
  },
  archive: {
    icon: FileArchive,
    color: '#ca8a04',
  },
  text: {
    icon: FileText,
    color: '#64748b',
  },
  other: {
    icon: File,
    color: '#64748b',
  },
}

export default function DocumentCard({
  document,
  viewMode,
}) {
  const category = getFileCategory(document.name)
  const style = fileStyles[category]
  const Icon = style.icon

  const extension =
    getFileExtension(document.name).toUpperCase() ||
    'FILE'

  const date = new Date(
    document.updatedAt
  ).toLocaleDateString('vi-VN')

  if (viewMode === 'grid') {
    return (
      <div className="
        flex min-w-0 flex-col gap-3
        rounded-lg border border-[var(--border)]
        bg-[var(--surface)] p-5
        hover:bg-[var(--surface-hover)]
      ">
        <Icon
          size={36}
          strokeWidth={1.6}
          style={{ color: style.color }}
        />

        <p
          title={document.name}
          className="truncate font-medium"
        >
          {document.name}
        </p>

        <div className="
          flex flex-wrap justify-between gap-2
          text-sm text-[var(--text-secondary)]
        ">
          <span>{extension}</span>
          <span>{formatFileSize(document.size)}</span>
        </div>

        <span className="text-xs text-[var(--text-secondary)]">
          {date}
        </span>
      </div>
    )
  }

  return (
    <div className="
      flex min-h-[64px] items-center gap-4
      border-b border-[var(--border)]
      px-4 py-3 last:border-b-0
      hover:bg-[var(--surface-hover)]
    ">
      <Icon
        size={28}
        strokeWidth={1.6}
        style={{ color: style.color }}
        className="shrink-0"
      />

      <div className="min-w-0 flex-1">
        <p
          title={document.name}
          className="truncate font-medium"
        >
          {document.name}
        </p>

        <p className="
          text-xs text-[var(--text-secondary)]
          sm:hidden
        ">
          {extension} · {formatFileSize(document.size)}
        </p>
      </div>

      <span className="
        hidden w-24 shrink-0 text-sm
        text-[var(--text-secondary)] md:block
      ">
        {extension}
      </span>

      <span className="
        hidden w-24 shrink-0 text-sm
        text-[var(--text-secondary)] sm:block
      ">
        {formatFileSize(document.size)}
      </span>

      <span className="
        hidden w-32 shrink-0 text-sm
        text-[var(--text-secondary)] lg:block
      ">
        {date}
      </span>

      <span className="w-5 shrink-0" />
    </div>
  )
}
