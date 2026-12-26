
import { useState } from 'react'
import {
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import Sidebar from './Sidebar'
import Header from './Header'
import { useTheme } from '../../hooks/useTheme'
import { useDocuments } from '../../hooks/useDocuments'

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [uploadRequest, setUploadRequest] = useState(0)

  const { theme, toggleTheme } = useTheme()
  const documents = useDocuments()

  const location = useLocation()
  const navigate = useNavigate()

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
        onClose={() => setSidebarOpen(false)}
        onUpload={requestUpload}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          theme={theme}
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
              ...documents,
            }}
          />
        </main>
      </div>
    </div>
  )
}
