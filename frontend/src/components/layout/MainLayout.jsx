
import { useEffect, useState } from 'react'
import {
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import Sidebar from './Sidebar'
import Header from './Header'
import { useTheme } from '../../hooks/useTheme'
import { useSidebarPreferences } from '../../hooks/useSidebarPreferences'
import { useDocuments } from '../../hooks/useDocuments'

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [uploadRequest, setUploadRequest] = useState(0)

  const { theme, themeMode, setThemeMode, toggleTheme } = useTheme()
  const { sidebarCollapsed, toggleSidebar } = useSidebarPreferences()
  const documents = useDocuments()

  const location = useLocation()
  const navigate = useNavigate()

  // Đóng ngăn menu khi chuyển lên kích thước desktop.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    function handleResize(event) {
      if (event.matches) setSidebarOpen(false)
    }
    desktop.addEventListener('change', handleResize)
    return () => desktop.removeEventListener('change', handleResize)
  }, [])

  function requestUpload() {
    setSidebarOpen(false)

    if (
      location.pathname !== '/' &&
      location.pathname !== '/shared'
    ) {
      navigate('/')
    }

    setUploadRequest((previous) => previous + 1)
  }

  return (
    <div className="
      flex min-h-dvh
      bg-[var(--background)]
      text-[var(--text-primary)]
    ">
      <Sidebar
        isOpen={sidebarOpen}
        collapsed={sidebarCollapsed}
        onClose={() => setSidebarOpen(false)}
        onUpload={requestUpload}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          theme={theme}
          themeMode={themeMode}
          sidebarOpen={sidebarOpen}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={toggleSidebar}
          onToggleTheme={toggleTheme}
          onOpenMenu={() => setSidebarOpen(true)}
          search={search}
          onSearchChange={setSearch}
        />

        <main className="min-w-0 flex-1">
          <Outlet
            context={{
              search,
              setSearch,
              uploadRequest,
              setUploadRequest,
              theme,
              themeMode,
              setThemeMode,
              ...documents,
            }}
          />
        </main>
      </div>
    </div>
  )
}
