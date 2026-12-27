import { useLayoutEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import {
  Cloud, FolderOpen, Users, Clock3, Star, Trash2,
  Settings, Upload, X, HardDrive,
} from 'lucide-react'

const navigation = [
  { label: 'Tài liệu của tôi', path: '/', icon: FolderOpen },
  { label: 'Thư viện chung', path: '/shared', icon: Users },
  { label: 'Gần đây', path: '/recent', icon: Clock3 },
  { label: 'Yêu thích', path: '/favorites', icon: Star },
  { label: 'Thùng rác', path: '/trash', icon: Trash2 },
]

function SidebarLink({ item, collapsed, onClose }) {
  const Icon = item.icon
  return (
    <NavLink
      to={item.path}
      end={item.path === '/'}
      aria-label={item.label}
      title={collapsed ? item.label : undefined}
      onClick={onClose}
      className={({ isActive }) => `
        flex min-h-[48px] items-center rounded-lg text-[15px]
        font-medium transition-colors
        ${collapsed ? 'justify-center px-2' : 'gap-3 px-3'}
        ${isActive
          ? 'bg-[var(--surface-active)] text-[var(--text-primary)]'
          : 'text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]'}
      `}
    >
      <Icon size={22} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
      {!collapsed && <span>{item.label}</span>}
    </NavLink>
  )
}

function SidebarContent({ collapsed = false, onClose, onUpload, mobile = false, closeRef }) {
  return (
    <>
      <div className={`flex h-[76px] shrink-0 items-center ${collapsed ? 'justify-center' : 'justify-between px-5'}`}>
        <div className="flex items-center gap-3" title={collapsed ? 'EduDrive' : undefined}>
          <Cloud size={31} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
          <span className={collapsed ? 'sr-only' : 'text-[24px] font-semibold'}>
            EduDrive
          </span>
        </div>
        {mobile && (
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng menu"
            className="icon-btn shrink-0"
          >
            <X size={22} />
          </button>
        )}
      </div>

      <div className={`shrink-0 pb-5 pt-2 ${collapsed ? 'px-3' : 'px-4'}`}>
        <button
          type="button"
          onClick={onUpload}
          aria-label="Tải tài liệu lên"
          title={collapsed ? 'Tải tài liệu lên' : undefined}
          className="btn btn-primary w-full"
        >
          <Upload size={20} className="shrink-0" aria-hidden="true" />
          {!collapsed && <span>Tải tài liệu lên</span>}
        </button>
      </div>

      <nav aria-label="Điều hướng chính" className="flex flex-col gap-1 px-3">
        {navigation.map(item => (
          <SidebarLink key={item.path} item={item} collapsed={collapsed} onClose={onClose} />
        ))}
      </nav>

      <div className="mt-auto px-3 pb-5 pt-4">
        <SidebarLink
          item={{ label: 'Cài đặt', path: '/settings', icon: Settings }}
          collapsed={collapsed}
          onClose={onClose}
        />
        {collapsed ? (
          <div
            className="mt-4 flex justify-center border-t border-[var(--border)] pt-5 text-[var(--text-secondary)]"
            title="Chưa kết nối bộ nhớ"
          >
            <HardDrive size={21} aria-hidden="true" />
            <span className="sr-only">Chưa kết nối bộ nhớ</span>
          </div>
        ) : (
          <div className="mt-4 border-t border-[var(--border)] px-3 pt-5">
            <p className="text-sm font-medium">Bộ nhớ lưu trữ</p>
            <div className="mt-3 h-2 rounded-full bg-[var(--surface-active)]" aria-hidden="true" />
            <p className="mt-2 text-[13px] text-[var(--text-secondary)]">
              Chưa kết nối bộ nhớ
            </p>
          </div>
        )}
      </div>
    </>
  )
}

function MobileSidebar({ onClose, onUpload }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    dialog.showModal()
    closeRef.current?.focus()
    return () => {
      if (dialog.open) dialog.close()
      if (previousFocus instanceof HTMLElement &&
          previousFocus.isConnected && previousFocus.getClientRects().length) {
        previousFocus.focus()
      }
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      id="mobile-sidebar"
      aria-label="Menu điều hướng"
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[280px] max-w-[calc(100%-32px)] overflow-hidden border-0 bg-[var(--surface)] p-0 text-[var(--text-primary)] shadow-xl backdrop:bg-black/40"
    >
      <aside className="flex h-full flex-col overflow-y-auto">
        <SidebarContent mobile closeRef={closeRef} onClose={onClose} onUpload={onUpload} />
      </aside>
    </dialog>
  )
}

export default function Sidebar({ isOpen, collapsed, onClose, onUpload }) {
  return (
    <>
      <aside
        id="desktop-sidebar"
        data-collapsed={collapsed}
        className={`sticky top-0 hidden h-dvh shrink-0 flex-col overflow-y-auto
          border-r border-[var(--border)] bg-[var(--surface)] lg:flex
          ${collapsed ? 'w-[76px]' : 'w-[256px]'}`}
      >
        <SidebarContent collapsed={collapsed} onUpload={onUpload} />
      </aside>
      {isOpen && <MobileSidebar onClose={onClose} onUpload={onUpload} />}
    </>
  )
}
