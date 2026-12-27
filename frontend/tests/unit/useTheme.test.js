import { act, cleanup, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTheme } from '../../src/hooks/useTheme'

const key = 'edudrive-theme'
let media

function changeSystem(dark) {
  act(() => {
    media.matches = dark
    media.dispatchEvent(new Event('change'))
  })
}

beforeEach(() => {
  localStorage.clear()
  media = Object.assign(new EventTarget(), { matches: false })
  vi.stubGlobal('matchMedia', vi.fn(() => media))
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  localStorage.clear()
  delete document.documentElement.dataset.theme
})

describe('Tùy chọn giao diện', () => {
  it.each([[false, 'light'], [true, 'dark']])(
    'Mặc định theo hệ thống (dark = %s)', (dark, expected) => {
      media.matches = dark
      const { result } = renderHook(useTheme)
      expect(result.current.themeMode).toBe('system')
      expect(result.current.theme).toBe(expected)
      expect(document.documentElement.dataset.theme).toBe(expected)
      expect(localStorage.getItem(key)).toBe('system')
    },
  )

  it.each(['light', 'dark', 'system'])('Giữ tùy chọn đã lưu: %s', mode => {
    localStorage.setItem(key, mode)
    media.matches = true
    const { result } = renderHook(useTheme)
    expect(result.current.themeMode).toBe(mode)
    expect(result.current.theme).toBe(mode === 'system' ? 'dark' : mode)
  })

  it('Giá trị lưu không hợp lệ quay về theo hệ thống', () => {
    localStorage.setItem(key, 'wrong')
    const { result } = renderHook(useTheme)
    expect(result.current.themeMode).toBe('system')
    expect(localStorage.getItem(key)).toBe('system')
  })

  it('Cập nhật tức thời theo hệ thống mà không ghi đè tùy chọn', () => {
    const { result } = renderHook(useTheme)
    changeSystem(true)
    expect(result.current.theme).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem(key)).toBe('system')
    changeSystem(false)
    expect(result.current.theme).toBe('light')
  })

  it.each(['light', 'dark'])('Chế độ cố định %s không đổi theo hệ thống', mode => {
    const { result } = renderHook(useTheme)
    act(() => result.current.setThemeMode(mode))
    changeSystem(true)
    changeSystem(false)
    expect(result.current.theme).toBe(mode)
    expect(localStorage.getItem(key)).toBe(mode)
  })

  it('Chọn lại hệ thống sử dụng màu hệ thống hiện tại', () => {
    const { result } = renderHook(useTheme)
    act(() => result.current.setThemeMode('light'))
    changeSystem(true)
    act(() => result.current.setThemeMode('system'))
    expect(result.current.theme).toBe('dark')
    expect(localStorage.getItem(key)).toBe('system')
  })

  it.each([[false, 'dark'], [true, 'light']])(
    'Đổi nhanh từ hệ thống (dark = %s) sang màu cố định đối lập', (dark, expected) => {
      media.matches = dark
      const { result } = renderHook(useTheme)
      act(() => result.current.toggleTheme())
      expect(result.current.themeMode).toBe(expected)
      expect(result.current.theme).toBe(expected)
      expect(localStorage.getItem(key)).toBe(expected)
    },
  )

  it('Không chấp nhận tùy chọn không hợp lệ', () => {
    const { result } = renderHook(useTheme)
    act(() => result.current.setThemeMode('wrong'))
    expect(result.current.themeMode).toBe('system')
  })

  it('Hủy đăng ký theo dõi khi unmount', () => {
    const add = vi.spyOn(media, 'addEventListener')
    const remove = vi.spyOn(media, 'removeEventListener')
    const { unmount } = renderHook(useTheme)
    const listener = add.mock.calls.find(([type]) => type === 'change')[1]
    unmount()
    expect(remove).toHaveBeenCalledWith('change', listener)
  })

  it('Vẫn đổi theme nếu trình duyệt chặn lưu tùy chọn', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage blocked')
    })
    const { result } = renderHook(useTheme)
    expect(result.current.themeMode).toBe('system')
    act(() => result.current.setThemeMode('dark'))
    expect(result.current.theme).toBe('dark')
  })
})
