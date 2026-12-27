import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react'

const THEME_KEY = 'edudrive-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'
const modes = ['light', 'dark', 'system']

function readThemeMode() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (modes.includes(saved)) return saved
  } catch {
    // Vẫn cho phép đổi giao diện nếu bộ nhớ trình duyệt bị chặn.
  }
  return 'system'
}

function subscribeSystemTheme(notify) {
  const media = window.matchMedia(DARK_QUERY)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

function getSystemDark() {
  return window.matchMedia(DARK_QUERY).matches
}

export function useTheme() {
  const [themeMode, updateThemeMode] = useState(readThemeMode)
  const systemDark = useSyncExternalStore(subscribeSystemTheme, getSystemDark)
  const theme = themeMode === 'system'
    ? (systemDark ? 'dark' : 'light')
    : themeMode

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#141618' : '#f7f8fa')
  }, [theme])

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, themeMode)
    } catch {
      // Tùy chọn vẫn có hiệu lực trong phiên hiện tại.
    }
  }, [themeMode])

  function setThemeMode(mode) {
    if (modes.includes(mode)) updateThemeMode(mode)
  }

  function toggleTheme() {
    // Nút đổi nhanh luôn chọn cố định màu đối lập với giao diện hiện tại.
    setThemeMode(theme === 'light' ? 'dark' : 'light')
  }

  return { theme, themeMode, setThemeMode, toggleTheme }
}
