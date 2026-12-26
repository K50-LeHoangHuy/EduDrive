
import { NavLink } from 'react-router-dom'
import {
  Cloud,
  FolderOpen,
  Users,
  Clock3,
  Star,
  Trash2,
  Settings,
  Upload,
  X,
} from 'lucide-react'

const navigation = [
  {
    label: 'Tài liệu của tôi',
    path: '/',
    icon: FolderOpen,
  },
  {
    label: 'Thư viện chung',
    path: '/shared',
    icon: Users,
  },
  {
    label: 'Gần đây',
    path: '/recent',
    icon: Clock3,
  },
  {
    label: 'Yêu thích',
    path: '/favorites',
    icon: Star,
  },
  {
    label: 'Thùng rác',
    path: '/trash',
    icon: Trash2,
  },
]

export default function Sidebar({
  isOpen,
  onClose,
  onUpload,
}) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Đóng menu"
          onClick={onClose}
          className="
            fixed inset-0 z-30
            bg-black/30 lg:hidden
          "
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-40
          flex h-dvh w-[256px] flex-col
          border-r border-[var(--border)]
          bg-[var(--surface)]
          transition-transform duration-200
          lg:sticky lg:top-0 lg:translate-x-0
          ${
            isOpen
              ? 'translate-x-0'
              : '-translate-x-full'
          }
        `}
      >
        <div className="
          flex h-[76px] items-center
          justify-between px-5
        ">
          <div className="flex items-center gap-3">
            <Cloud size={31} strokeWidth={1.8} />

            <span className="text-[24px] font-semibold">
              EduDrive
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng menu"
            className="icon-btn lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        <div className="px-4 pb-5 pt-2">
          <button
            type="button"
            onClick={onUpload}
            className="btn btn-primary w-full"
        >
            <Upload size={20} />
            Tải tài liệu lên
        </button>
        </div>

        <nav className="flex flex-col gap-1 px-3">
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                className={({ isActive }) => `
                  flex min-h-[48px]
                  items-center gap-3
                  rounded-lg px-3
                  text-[15px] font-medium
                  transition-colors
                  ${
                    isActive
                      ? 'bg-[var(--surface-active)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
                  }
                `}
              >
                <Icon size={21} strokeWidth={1.8} />

                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-auto px-3 pb-5">
          <NavLink
            to="/settings"
            onClick={onClose}
            className={({ isActive }) => `
              flex min-h-[48px] items-center
              gap-3 rounded-lg px-3
              text-[15px] font-medium
              ${
                isActive
                  ? 'bg-[var(--surface-active)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'
              }
            `}
          >
            <Settings size={21} strokeWidth={1.8} />
            Cài đặt
          </NavLink>

          <div className="
            mt-4 border-t
            border-[var(--border)]
            px-3 pt-5
          ">
            <p className="text-sm font-medium">
              Bộ nhớ lưu trữ
            </p>

            <div className="
              mt-3 h-2 overflow-hidden
              rounded-full
              bg-[var(--surface-active)]
            ">
              <div className="
                h-full w-0 rounded-full
                bg-[var(--primary)]
              " />
            </div>

            <p className="
              mt-2 text-[13px]
              text-[var(--text-secondary)]
            ">
              Chưa kết nối bộ nhớ
            </p>

            <p className="
              mt-5 text-xs
              text-[var(--text-secondary)]
            ">
              EduDrive v1.0.0
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
