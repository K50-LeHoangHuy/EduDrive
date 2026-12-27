import { useEffect, useState } from 'react'

const SIDEBAR_KEY = 'edudrive-sidebar-collapsed'

export function useSidebarPreferences() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_KEY) === 'true'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_KEY, String(sidebarCollapsed))
    } catch {
      // Không làm gián đoạn thao tác nếu localStorage bị chặn.
    }
  }, [sidebarCollapsed])

  function toggleSidebar() {
    setSidebarCollapsed(previous => !previous)
  }

  return { sidebarCollapsed, toggleSidebar }
}
