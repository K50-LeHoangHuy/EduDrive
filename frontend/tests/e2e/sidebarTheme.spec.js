import { expect, test } from '@playwright/test'
import { button, createFolder, item, main, modal, navigate, openUpload, search } from './helpers.js'

const sidebar = page => page.locator('#desktop-sidebar')
const drawer = page => page.getByRole('dialog', { name: 'Menu điều hướng' })
const toggle = (page, collapsed = false) => button(page, collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên')
const mobileMenu = page => button(page, 'Mở menu')
const mode = (page, name) => main(page).getByRole('radio', { name, exact: true })

async function expectTheme(page, theme) {
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
}

async function expectNoOverflow(page) {
  await expect.poll(() => page.evaluate(() =>
    document.documentElement.scrollWidth - window.innerWidth
  )).toBeLessThanOrEqual(1)
}

test.describe('Thanh bên desktop', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
  })

  test('Thu gọn và mở rộng, tăng diện tích nội dung, không có nút menu mobile', async ({ page }) => {
    await expect(sidebar(page)).toHaveAttribute('data-collapsed', 'false')
    await expect(mobileMenu(page)).toHaveCount(0)
    await expect(button(page, 'Đóng menu')).toHaveCount(0)
    const before = await main(page).boundingBox()
    await toggle(page).click()
    await expect(sidebar(page)).toHaveAttribute('data-collapsed', 'true')
    await expect(toggle(page, true)).toHaveAttribute('aria-expanded', 'false')
    expect((await sidebar(page).boundingBox()).width).toBe(76)
    expect((await main(page).boundingBox()).width).toBeGreaterThan(before.width + 150)
    await expectNoOverflow(page)
    await toggle(page, true).click()
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true')
    expect((await sidebar(page).boundingBox()).width).toBe(256)
  })

  test('Ghi nhớ thu gọn và mở rộng sau tải lại', async ({ page }) => {
    await toggle(page).click()
    await page.reload()
    await expect(toggle(page, true)).toBeVisible()
    await expect(sidebar(page)).toHaveAttribute('data-collapsed', 'true')
    await toggle(page, true).click()
    await page.reload()
    await expect(toggle(page)).toBeVisible()
    await expect(sidebar(page)).toHaveAttribute('data-collapsed', 'false')
  })

  test('Icon có tên và tooltip, điều hướng đúng và đánh dấu mục đang mở', async ({ page }) => {
    await toggle(page).click()
    for (const name of ['Thư viện chung', 'Gần đây', 'Yêu thích', 'Thùng rác', 'Cài đặt', 'Tài liệu của tôi']) {
      const link = sidebar(page).getByRole('link', { name, exact: true })
      await expect(link).toHaveAttribute('title', name)
      await navigate(page, name)
      await expect(link).toHaveAttribute('aria-current', 'page')
      await expect(sidebar(page)).toHaveAttribute('data-collapsed', 'true')
    }
  })

  test('Tải lên từ icon thu gọn ở Cài đặt vẫn mở đúng hộp thoại', async ({ page }) => {
    await toggle(page).click()
    await navigate(page, 'Cài đặt')
    await openUpload(page, true)
    await expect(page).toHaveURL(/\/$/)
    await button(modal(page), 'Hủy').click()
    await expect(toggle(page, true)).toBeVisible()
  })

  test('Thu gọn không làm mất tài liệu, tìm kiếm hoặc dạng hiển thị', async ({ page }) => {
    await createFolder(page, 'Giải tích')
    await button(main(page), 'Dạng lưới').click()
    await search(page).fill('Giải tích')
    await toggle(page).click()
    await expect(item(page, 'Giải tích')).toBeVisible()
    await expect(search(page)).toHaveValue('Giải tích')
    await expect(button(main(page), 'Dạng lưới')).toHaveAttribute('aria-pressed', 'true')
    await toggle(page, true).click()
    await expect(item(page, 'Giải tích')).toBeVisible()
  })
})

test.describe('Menu mobile và thay đổi kích thước', () => {
  test('Menu đóng mặc định, chỉ mở khi yêu cầu, đóng bằng Esc và trả focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await expect(toggle(page)).toHaveCount(0)
    await expect(page.getByRole('link', { name: 'Thư viện chung' })).toHaveCount(0)
    await mobileMenu(page).click()
    await expect(drawer(page)).toBeVisible()
    await expect(button(drawer(page), 'Đóng menu')).toBeFocused()
    await expect(drawer(page).getByText('EduDrive', { exact: true })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(drawer(page)).toHaveCount(0)
    await expect(mobileMenu(page)).toBeFocused()
    await expect(mobileMenu(page)).toHaveAttribute('aria-expanded', 'false')
  })

  test('Bấm vùng nền hoặc nút đóng để đóng menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await mobileMenu(page).click()
    await expect(drawer(page)).toBeVisible()
    await page.mouse.click(360, 300)
    await expect(drawer(page)).toHaveCount(0)
    await mobileMenu(page).click()
    await button(drawer(page), 'Đóng menu').click()
    await expect(drawer(page)).toHaveCount(0)
  })

  test('Tải lên từ menu mobile, menu đóng và hộp tải lên hoạt động', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/settings')
    await mobileMenu(page).click()
    await button(drawer(page), 'Tải tài liệu lên').click()
    await expect(drawer(page)).toHaveCount(0)
    await expect(modal(page)).toBeVisible()
    await expect(page).toHaveURL(/\/$/)
    await button(modal(page), 'Hủy').click()
    await expect(mobileMenu(page)).toBeVisible()
  })

  test('Trạng thái thu gọn desktop độc lập với mobile và việc resize', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await toggle(page).click()
    await page.setViewportSize({ width: 390, height: 844 })
    await expect(sidebar(page)).toBeHidden()
    await expect(drawer(page)).toHaveCount(0)
    await mobileMenu(page).click()
    await expect(drawer(page).getByText('Tài liệu của tôi', { exact: true })).toBeVisible()
    await page.setViewportSize({ width: 1280, height: 800 })
    await expect(drawer(page)).toHaveCount(0)
    await expect(toggle(page, true)).toBeVisible()
    await page.setViewportSize({ width: 390, height: 844 })
    await expect(drawer(page)).toHaveCount(0)
    await expect(mobileMenu(page)).toBeVisible()
    await expectNoOverflow(page)
  })

  test('Màn hình 320px: Cài đặt rõ ràng, không tràn ngang', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await page.goto('/')
    await mobileMenu(page).click()
    await navigate(page, 'Cài đặt')
    await expect(drawer(page)).toHaveCount(0)
    await mode(page, 'Tối').check()
    await expectTheme(page, 'dark')
    await expectNoOverflow(page)
    await search(page).fill('Tìm kiếm')
    await expect(mode(page, 'Theo hệ thống')).toBeVisible()
    await expectNoOverflow(page)
  })
})

test.describe('Cài đặt giao diện', () => {
  test('Mặc định Theo hệ thống, đồng bộ tức thời và giữ sau tải lại', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/settings')
    await expect(mode(page, 'Theo hệ thống')).toBeChecked()
    await expectTheme(page, 'light')
    await page.emulateMedia({ colorScheme: 'dark' })
    await expectTheme(page, 'dark')
    await expect(main(page).getByRole('status')).toHaveText('Đang hiển thị: Tối')
    await page.reload()
    await expect(mode(page, 'Theo hệ thống')).toBeChecked()
    await expectTheme(page, 'dark')
    await page.emulateMedia({ colorScheme: 'light' })
    await expectTheme(page, 'light')
  })

  test('Chọn Sáng/Tối cố định, đổi hệ thống không ghi đè', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/settings')
    await mode(page, 'Sáng').check()
    await expectTheme(page, 'light')
    await page.reload()
    await expect(mode(page, 'Sáng')).toBeChecked()
    await expectTheme(page, 'light')
    await mode(page, 'Tối').check()
    await page.emulateMedia({ colorScheme: 'light' })
    await expectTheme(page, 'dark')
    await page.reload()
    await expect(mode(page, 'Tối')).toBeChecked()
    await expectTheme(page, 'dark')
    await mode(page, 'Theo hệ thống').check()
    await expectTheme(page, 'light')
  })

  test('Đổi nhanh tại header đồng bộ lựa chọn trong Cài đặt', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/settings')
    const quick = button(page, 'Đổi giao diện sáng tối')
    await quick.click()
    await expect(mode(page, 'Sáng')).toBeChecked()
    await expectTheme(page, 'light')
    await quick.click()
    await expect(mode(page, 'Tối')).toBeChecked()
    await expectTheme(page, 'dark')
    await mode(page, 'Theo hệ thống').check()
    await navigate(page, 'Tài liệu của tôi')
    await page.emulateMedia({ colorScheme: 'light' })
    await expectTheme(page, 'light')
    await navigate(page, 'Cài đặt')
    await expect(mode(page, 'Theo hệ thống')).toBeChecked()
  })

  test('Tùy chọn Sáng/Tối từ phiên bản cũ được giữ nguyên', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.addInitScript(() => {
      if (localStorage.getItem('edudrive-theme') === null) {
        localStorage.setItem('edudrive-theme', 'dark')
      }
    })
    await page.goto('/settings')
    await expect(mode(page, 'Tối')).toBeChecked()
    await expectTheme(page, 'dark')
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#141618')
  })
})
