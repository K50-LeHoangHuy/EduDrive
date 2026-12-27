import { test, expect } from '@playwright/test'
import { main, modal, item, button, sort, navigate, createFolder, openUpload } from './helpers.js'

test.describe('Tùy chọn và responsive', () => {
  test('Đổi Light/Dark Mode và ghi nhớ sau tải lại', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/')
    const html = page.locator('html')
    await expect(html).toHaveAttribute('data-theme', 'light')
    const toggle = button(page, 'Đổi giao diện sáng tối')
    await toggle.click()
    await expect(html).toHaveAttribute('data-theme', 'dark')
    await page.reload()
    await expect(html).toHaveAttribute('data-theme', 'dark')
    await toggle.click()
    await expect(html).toHaveAttribute('data-theme', 'light')
    await page.reload()
    await expect(html).toHaveAttribute('data-theme', 'light')
  })

  test('Khởi tạo giao diện tối theo hệ điều hành khi chưa chọn theme', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await openUpload(page)
    await expect(modal(page)).toBeVisible()
    await button(modal(page), 'Hủy').click()
    await createFolder(page, 'Dark test')
    await expect(item(page, 'Dark test')).toBeVisible()
  })

  test('Ghi nhớ chế độ List/Grid và sắp xếp; dữ liệu hiện còn tạm thời', async ({ page }) => {
    await page.goto('/')
    await createFolder(page, 'Tạm thời')
    await button(main(page), 'Dạng lưới').click()
    await sort(page).selectOption('size-desc')
    await page.reload()
    await expect(button(main(page), 'Dạng lưới')).toHaveAttribute('aria-pressed', 'true')
    await expect(sort(page)).toHaveValue('size-desc')
    // Đây là giới hạn đã thống nhất ở bản frontend, không phải yêu cầu lâu dài.
    await expect(item(page, 'Tạm thời')).toHaveCount(0)
  })

  test('Điện thoại 390px: mở sidebar, điều hướng, thao tác và không tràn ngang', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await button(page, 'Mở menu').click()
    await navigate(page, 'Thư viện chung')
    await createFolder(page, 'Môn học')
    await button(main(page), 'Dạng lưới').click()
    await expect(item(page, 'Môn học')).toBeVisible()
    await expect.poll(() => page.evaluate(() =>
      document.documentElement.scrollWidth - window.innerWidth
    )).toBeLessThanOrEqual(1)
    await openUpload(page)
    const bounds = await modal(page).boundingBox()
    expect(bounds.x).toBeGreaterThanOrEqual(0)
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(390)
    await button(modal(page), 'Hủy').click()
  })

  test('Truy cập trang cài đặt và gần đây qua Sidebar', async ({ page }) => {
    await page.goto('/')
    await navigate(page, 'Cài đặt')
    await expect(main(page).getByRole('heading', { name: 'Cài đặt hệ thống' })).toBeVisible()
    await navigate(page, 'Gần đây')
    await expect(main(page).getByRole('heading', { name: 'Chưa có hoạt động' })).toBeVisible()
  })
})
