import {
  Menu, Search, Moon, Sun, UserRound, PanelLeftClose, PanelLeftOpen,
} from 'lucide-react'

export default function Header({
  theme,
  themeMode,
  onToggleTheme,
  sidebarOpen,
  sidebarCollapsed,
  onOpenMenu,
  onToggleSidebar,
  search,
  onSearchChange,
}) {
  const sidebarLabel = sidebarCollapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'
  const SidebarIcon = sidebarCollapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-3 sm:gap-3 sm:px-6">
      <div className="shrink-0 lg:hidden">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Mở menu"
          aria-haspopup="dialog"
          aria-expanded={sidebarOpen}
          aria-controls={sidebarOpen ? 'mobile-sidebar' : undefined}
          className="icon-btn"
        >
          <Menu size={24} />
        </button>
      </div>

      <div className="hidden shrink-0 lg:block">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarLabel}
          title={sidebarLabel}
          aria-expanded={!sidebarCollapsed}
          aria-controls="desktop-sidebar"
          className="icon-btn"
        >
          <SidebarIcon size={23} />
        </button>
      </div>

      <div className="flex h-[46px] min-w-0 flex-1 max-w-[640px] items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 focus-within:border-slate-400 sm:px-4">
        <Search size={21} className="shrink-0 text-[var(--text-secondary)]" />
        <input
          type="search"
          aria-label="Tìm kiếm tài liệu"
          placeholder="Tìm kiếm tài liệu..."
          value={search}
          onChange={event => onSearchChange(event.target.value)}
          className="w-full min-w-0 bg-transparent text-[15px] outline-none placeholder:text-[var(--text-secondary)] focus-visible:outline-none"
        />
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Đổi giao diện sáng tối"
          title={themeMode === 'system'
            ? 'Đổi giao diện sáng tối (đang theo hệ thống)'
            : 'Đổi giao diện sáng tối'}
          className="icon-btn"
        >
          {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
        </button>
        <div className="hidden h-8 w-px bg-[var(--border)] sm:block" />
        <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-active)] sm:flex" aria-hidden="true">
          <UserRound size={21} />
        </div>
      </div>
    </header>
  )
}
