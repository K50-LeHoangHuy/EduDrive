
import { useEffect, useState } from 'react'

const VIEW_KEY = 'edudrive-view-mode'
const SORT_KEY = 'edudrive-sort-by'

const validSorts = [
  'name-asc',
  'name-desc',
  'date-desc',
  'date-asc',
  'size-desc',
  'size-asc',
]

export function useViewPreferences() {
  const [viewMode, setViewMode] = useState(() => {
    const saved = localStorage.getItem(VIEW_KEY)

    return saved === 'grid' ? 'grid' : 'list'
  })

  const [sortBy, setSortBy] = useState(() => {
    const saved = localStorage.getItem(SORT_KEY)

    return validSorts.includes(saved)
      ? saved
      : 'name-asc'
  })

  useEffect(() => {
    localStorage.setItem(VIEW_KEY, viewMode)
  }, [viewMode])

  useEffect(() => {
    localStorage.setItem(SORT_KEY, sortBy)
  }, [sortBy])

  return {
    viewMode,
    setViewMode,
    sortBy,
    setSortBy,
  }
}
