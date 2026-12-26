
import { ArrowUp, ArrowDown } from 'lucide-react'

export default function DocumentListHeader({
  sortBy,
  onSortChange,
}) {
  function renderColumn(label, field, className) {
    const isActive = sortBy.startsWith(`${field}-`)

    const isDescending =
      sortBy === `${field}-desc`

    const Icon = isDescending
      ? ArrowDown
      : ArrowUp

    return (
      <button
        type="button"
        onClick={() =>
          onSortChange(
            isActive && !isDescending
              ? `${field}-desc`
              : `${field}-asc`
          )
        }
        className={`
          items-center gap-1.5 text-left
          hover:text-[var(--text-primary)]
          ${className}
        `}
      >
        {label}

        {isActive && <Icon size={15} />}
      </button>
    )
  }

  return (
    <div className="
      flex min-h-12 items-center gap-4
      border-b border-[var(--border)]
      bg-[var(--surface-hover)] px-4
      text-sm font-medium
      text-[var(--text-secondary)]
    ">
      {renderColumn(
        'Tên',
        'name',
        'flex min-w-0 flex-1 pl-11'
      )}

      <span className="hidden w-24 shrink-0 md:block">
        Loại
      </span>

      {renderColumn(
        'Dung lượng',
        'size',
        'hidden w-24 shrink-0 sm:flex'
      )}

      {renderColumn(
        'Ngày cập nhật',
        'date',
        'hidden w-32 shrink-0 lg:flex'
      )}

      <span className="w-5 shrink-0" />
    </div>
  )
}
