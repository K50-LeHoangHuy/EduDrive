import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useSidebarPreferences } from '../../src/hooks/useSidebarPreferences'

const key = 'edudrive-sidebar-collapsed'

beforeEach(() => localStorage.clear())

describe('Tùy chọn thanh bên desktop', () => {
  it('Mặc định mở rộng', () => {
    const { result } = renderHook(useSidebarPreferences)
    expect(result.current.sidebarCollapsed).toBe(false)
    expect(localStorage.getItem(key)).toBe('false')
  })

  it.each([['true', true], ['false', false], ['wrong', false]])(
    'Đọc trạng thái đã lưu %s', (saved, expected) => {
      localStorage.setItem(key, saved)
      const { result } = renderHook(useSidebarPreferences)
      expect(result.current.sidebarCollapsed).toBe(expected)
    },
  )

  it('Đổi trạng thái và ghi nhớ sau khi mount lại', () => {
    const { result, unmount } = renderHook(useSidebarPreferences)
    act(() => result.current.toggleSidebar())
    expect(result.current.sidebarCollapsed).toBe(true)
    expect(localStorage.getItem(key)).toBe('true')
    unmount()

    const next = renderHook(useSidebarPreferences)
    expect(next.result.current.sidebarCollapsed).toBe(true)
    act(() => next.result.current.toggleSidebar())
    expect(next.result.current.sidebarCollapsed).toBe(false)
    expect(localStorage.getItem(key)).toBe('false')
  })

  it('Vẫn thu gọn nếu trình duyệt chặn lưu tùy chọn', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage blocked')
    })
    const { result } = renderHook(useSidebarPreferences)
    expect(result.current.sidebarCollapsed).toBe(false)
    act(() => result.current.toggleSidebar())
    expect(result.current.sidebarCollapsed).toBe(true)
  })
})
