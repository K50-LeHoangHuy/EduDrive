
import {
  FolderPlus,
  List,
  LayoutGrid,
  ArrowDownUp,
  Filter,
} from 'lucide-react'

import { formatFileSize } from '../../utils/fileUtils'

const filterOptions = [
  ['all', 'Tất cả định dạng'],
  ['folder', 'Thư mục'],
  ['pdf', 'PDF'],
  ['word', 'Word'],
  ['excel', 'Excel'],
  ['powerpoint', 'PowerPoint'],
  ['image', 'Hình ảnh'],
  ['archive', 'File nén'],
  ['text', 'Văn bản'],
  ['other', 'Định dạng khác'],
]

const sortOptions = [
  ['name-asc', 'Tên A – Z'],
  ['name-desc', 'Tên Z – A'],
  ['date-desc', 'Mới nhất'],
  ['date-asc', 'Cũ nhất'],
  ['size-desc', 'Dung lượng giảm dần'],
  ['size-asc', 'Dung lượng tăng dần'],
]

export default function DocumentToolbar({
  canManage,
  onCreateFolder,
  filter,
  onFilterChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewChange,
  stats,
}) {
  const selectClass = `
    h-11 min-w-0 cursor-pointer
    rounded-lg border border-[var(--border)]
    bg-[var(--surface)]
    px-3 text-[15px]
    text-[var(--text-primary)]
    outline-none
    focus:border-slate-400
  `

  return (
    <div className="
      mt-5 space-y-3
      border-y border-[var(--border)] py-3
    ">
      <div className="
        flex flex-wrap items-center
        justify-between gap-3
      ">
        <div className="flex flex-wrap items-center gap-3">
          {canManage && (
            <button
              type="button"
              onClick={onCreateFolder}
              className="btn btn-secondary"
            >
              <FolderPlus size={20} />
              Thư mục mới
            </button>
          )}

          <div className="flex items-center gap-2">
            <Filter
              size={18}
              className="text-[var(--text-secondary)]"
            />

            <select
              aria-label="Lọc định dạng"
              value={filter}
              onChange={(event) =>
                onFilterChange(event.target.value)
              }
              className={selectClass}
            >
              {filterOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <ArrowDownUp
              size={18}
              className="text-[var(--text-secondary)]"
            />

            <select
              aria-label="Sắp xếp tài liệu"
              value={sortBy}
              onChange={(event) =>
                onSortChange(event.target.value)
              }
              className={selectClass}
            >
              {sortOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="
            flex gap-1 rounded-lg
            border border-[var(--border)]
            bg-[var(--surface)] p-1
          ">
            <button
              type="button"
              title="Danh sách"
              aria-label="Danh sách"
              aria-pressed={viewMode === 'list'}
              onClick={() => onViewChange('list')}
              className={`icon-btn ${
                viewMode === 'list'
                  ? 'bg-[var(--surface-active)]'
                  : ''
              }`}
            >
              <List size={21} />
            </button>

            <button
              type="button"
              title="Dạng lưới"
              aria-label="Dạng lưới"
              aria-pressed={viewMode === 'grid'}
              onClick={() => onViewChange('grid')}
              className={`icon-btn ${
                viewMode === 'grid'
                  ? 'bg-[var(--surface-active)]'
                  : ''
              }`}
            >
              <LayoutGrid size={21} />
            </button>
          </div>
        </div>
      </div>

      <div className="
        flex flex-wrap items-center gap-x-2 gap-y-1
        text-sm text-[var(--text-secondary)]
      ">
        <span>{stats.folders} thư mục</span>
        <span>·</span>
        <span>{stats.files} tài liệu</span>
        <span>·</span>
        <span>{formatFileSize(stats.totalSize)}</span>

        {filter !== 'all' && (
          <button
            type="button"
            onClick={() => onFilterChange('all')}
            className="ml-2 font-medium underline"
          >
            Xóa bộ lọc
          </button>
        )}
      </div>
    </div>
  )
}
