import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { action, button, file, item, main, menu, modal, navigate, trash, restore, upload } from './helpers.js'
import { sampleImage, samplePdf } from './previewFixtures.js'

const viewer = page => page.getByRole('dialog', { name: 'Xem trước tài liệu' })
const card = (page, name) => button(main(page), 'Mở xem trước ' + name)
const control = (page, label) => button(viewer(page), label)

async function openPreview(page, fixture) {
  await upload(page, [fixture])
  await action(page, fixture.name, 'Xem trước')
  await expect(viewer(page)).toBeVisible()
}

async function expectPdfPage(page, number, color) {
  const canvas = viewer(page).getByRole('img', { name: 'Trang PDF ' + number })
  await expect(canvas).toBeVisible({ timeout: 15000 })
  // Kiểm tra pixel đã render, không chỉ kiểm tra sự tồn tại của canvas.
  await expect.poll(() => canvas.evaluate(element => {
    const pixel = element.getContext('2d').getImageData(
      Math.floor(element.width / 2), Math.floor(element.height / 2), 1, 1,
    ).data
    return Array.from(pixel)
  })).toEqual(color)
  return canvas
}

async function expectImage(page, name = 'Slide.png') {
  const image = viewer(page).getByRole('img', { name, exact: true })
  await expect(image).toBeVisible()
  await expect(image).toHaveJSProperty('naturalWidth', 480)
  return image
}

// PDF.js cần thời gian khởi tạo worker trong lần mở đầu trên CI.
test.setTimeout(60000)

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test.describe('Xem trước PDF', () => {
  test('Render PDF thật, chuyển trang tiếp và trang trước; giới hạn số trang', async ({ page }) => {
    await openPreview(page, samplePdf())
    await expectPdfPage(page, 1, [255, 0, 0, 255])
    await expect(viewer(page).getByText('1 / 2', { exact: true })).toBeVisible()
    await expect(control(page, 'Trang trước')).toBeDisabled()
    await control(page, 'Trang sau').click()
    await expectPdfPage(page, 2, [0, 0, 255, 255])
    await expect(control(page, 'Trang sau')).toBeDisabled()
    await control(page, 'Trang trước').click()
    await expectPdfPage(page, 1, [255, 0, 0, 255])
  })

  test('Phóng to, thu nhỏ và đặt lại mức zoom PDF', async ({ page }) => {
    await openPreview(page, samplePdf())
    const canvas = await expectPdfPage(page, 1, [255, 0, 0, 255])
    const original = (await canvas.boundingBox()).width
    await control(page, 'Phóng to').click()
    await expect(control(page, 'Đặt lại thu phóng')).toHaveText('125%')
    await expectPdfPage(page, 1, [255, 0, 0, 255])
    await expect.poll(async () => (await canvas.boundingBox())?.width).toBeGreaterThan(original)
    await control(page, 'Thu nhỏ').click()
    await control(page, 'Thu nhỏ').click()
    await expect(control(page, 'Đặt lại thu phóng')).toHaveText('75%')
    await expectPdfPage(page, 1, [255, 0, 0, 255])
    await expect.poll(async () => (await canvas.boundingBox())?.width).toBeLessThan(original)
    await control(page, 'Đặt lại thu phóng').click()
    await expect(control(page, 'Đặt lại thu phóng')).toHaveText('100%')
    await expectPdfPage(page, 1, [255, 0, 0, 255])
    await expect.poll(async () => (await canvas.boundingBox())?.width).toBeCloseTo(original, 0)
  })

  test('Nhấn đúp để mở PDF, đóng bằng Esc, ghi nhận Gần đây', async ({ page }) => {
    const fixture = samplePdf()
    await upload(page, [fixture])
    await card(page, fixture.name).click()
    await expect(viewer(page)).toHaveCount(0)
    await card(page, fixture.name).dblclick()
    await expectPdfPage(page, 1, [255, 0, 0, 255])
    await page.keyboard.press('Escape')
    await expect(viewer(page)).toHaveCount(0)
    await navigate(page, 'Gần đây')
    await expect(item(page, fixture.name)).toBeVisible()
  })

  test('PDF lỗi hiển thị thông báo và không ghi nhận đã truy cập', async ({ page }) => {
    const fixture = file('hong.pdf', 'not a pdf', 'application/pdf')
    await openPreview(page, fixture)
    await expect(viewer(page).getByRole('alert')).toContainText('Không thể mở PDF', { timeout: 15000 })
    await expect(control(page, 'Tải xuống')).toBeEnabled()
    await control(page, 'Đóng xem trước').click()
    await navigate(page, 'Gần đây')
    await expect(item(page, fixture.name)).toHaveCount(0)
  })

  test('Tải xuống PDF từ trình xem giữ nguyên tên và nội dung', async ({ page }) => {
    const fixture = samplePdf()
    await openPreview(page, fixture)
    await expectPdfPage(page, 1, [255, 0, 0, 255])
    const pending = page.waitForEvent('download')
    await control(page, 'Tải xuống').click()
    const download = await pending
    expect(download.suggestedFilename()).toBe(fixture.name)
    expect(await readFile(await download.path())).toEqual(fixture.buffer)
    await expect(viewer(page)).toBeVisible()
  })

  test('Đóng khi PDF đang tải, mở lại không phát sinh lỗi JavaScript', async ({ page }) => {
    const errors = []
    page.on('pageerror', err => errors.push(err.message))
    const fixture = samplePdf()
    await openPreview(page, fixture)
    await control(page, 'Đóng xem trước').click()
    await expect(viewer(page)).toHaveCount(0)
    await action(page, fixture.name, 'Xem trước')
    await expectPdfPage(page, 1, [255, 0, 0, 255])
    expect(errors).toEqual([])
  })
})

test.describe('Xem trước hình ảnh và thao tác chung', () => {
  test('Mở và xem ảnh PNG thật; kích thước và zoom 100%', async ({ page }) => {
    const fixture = sampleImage()
    await openPreview(page, fixture)
    const image = await expectImage(page)
    await expect(image).toHaveJSProperty('naturalHeight', 300)
    await expect(control(page, 'Đặt lại thu phóng')).toHaveText('100%')
    await expect(viewer(page).getByText('PNG ·', { exact: false })).toBeVisible()
  })

  test('Zoom ảnh có giới hạn 50–200%, đặt lại 100%', async ({ page }) => {
    await openPreview(page, sampleImage())
    const image = await expectImage(page)
    const original = (await image.boundingBox()).width
    for (let i = 0; i < 4; i++) await control(page, 'Phóng to').click()
    await expect(control(page, 'Phóng to')).toBeDisabled()
    await expect(control(page, 'Đặt lại thu phóng')).toHaveText('200%')
    await expect.poll(async () => (await image.boundingBox()).width).toBeCloseTo(2 * original, 0)
    for (let i = 0; i < 6; i++) await control(page, 'Thu nhỏ').click()
    await expect(control(page, 'Thu nhỏ')).toBeDisabled()
    await expect(control(page, 'Đặt lại thu phóng')).toHaveText('50%')
    await control(page, 'Đặt lại thu phóng').click()
    await expect.poll(async () => (await image.boundingBox()).width).toBeCloseTo(original, 0)
  })

  test('Mở ảnh dạng lưới bằng bàn phím và đóng bằng nút', async ({ page }) => {
    const fixture = sampleImage()
    await upload(page, [fixture])
    await button(main(page), 'Dạng lưới').click()
    await card(page, fixture.name).focus()
    await page.keyboard.press('Enter')
    await expectImage(page)
    await control(page, 'Đóng xem trước').click()
    await expect(viewer(page)).toHaveCount(0)
    await expect(card(page, fixture.name)).toBeFocused()
  })

  test('Giải phóng Blob URL của ảnh sau khi đóng trình xem', async ({ page }) => {
    await openPreview(page, sampleImage())
    const image = await expectImage(page)
    const url = await image.getAttribute('src')
    expect(url).toMatch(/^blob:/)
    const canRead = (value) => page.evaluate(async address => {
      try {
        const response = await fetch(address)
        return response.ok
      } catch {
        return false
      }
    }, value)
    expect(await canRead(url)).toBe(true)
    await control(page, 'Đóng xem trước').click()
    await expect(viewer(page)).toHaveCount(0)
    await expect.poll(() => canRead(url)).toBe(false)
  })

  test('Ảnh lỗi có thông báo và vẫn cho tải xuống', async ({ page }) => {
    await openPreview(page, file('hong.png', 'invalid png', 'image/png'))
    await expect(viewer(page).getByRole('alert')).toContainText('Không thể mở hình ảnh')
    await expect(control(page, 'Tải xuống')).toBeEnabled()
    await expect(control(page, 'Phóng to')).toBeDisabled()
  })

  test('Định dạng PowerPoint chưa hỗ trợ vẫn tải xuống đúng nội dung', async ({ page }) => {
    const fixture = file('slides.pptx', 'sample bytes')
    await openPreview(page, fixture)
    await expect(viewer(page).getByRole('alert')).toContainText('Chưa hỗ trợ xem trước định dạng này')
    const pending = page.waitForEvent('download')
    await control(page, 'Tải xuống').click()
    const download = await pending
    expect(download.suggestedFilename()).toBe(fixture.name)
    expect(await readFile(await download.path())).toEqual(fixture.buffer)
  })

  test('Mở rộng toàn màn hình và thu về cửa sổ', async ({ page }) => {
    await openPreview(page, sampleImage())
    await expectImage(page)
    const before = await viewer(page).boundingBox()
    await control(page, 'Toàn màn hình').click()
    await expect(control(page, 'Thu về cửa sổ')).toHaveAttribute('aria-pressed', 'true')
    const full = await viewer(page).boundingBox()
    expect(full.width).toBeGreaterThan(before.width)
    expect(full.height).toBeGreaterThan(before.height)
    await control(page, 'Thu về cửa sổ').click()
    await expect.poll(async () => (await viewer(page).boundingBox()).width).toBeCloseTo(before.width, 0)
  })

  test('Không xem trước file trong thùng rác; xem lại sau khôi phục', async ({ page }) => {
    const fixture = sampleImage()
    await upload(page, [fixture])
    await trash(page, fixture.name)
    await navigate(page, 'Thùng rác')
    await item(page, fixture.name).click()
    await expect(button(menu(page), 'Xem trước')).toHaveCount(0)
    await page.keyboard.press('Escape')
    await expect(card(page, fixture.name)).toHaveCount(0)
    await restore(page, fixture.name)
    await navigate(page, 'Tài liệu của tôi')
    await action(page, fixture.name, 'Xem trước')
    await expectImage(page)
  })

  test('Ảnh ở thư viện chung được ghi nhận trong Gần đây và xem lại được', async ({ page }) => {
    await navigate(page, 'Thư viện chung')
    const fixture = sampleImage()
    await openPreview(page, fixture)
    await expectImage(page)
    await control(page, 'Đóng xem trước').click()
    await navigate(page, 'Gần đây')
    await action(page, fixture.name, 'Xem trước')
    await expectImage(page)
  })

  test('Đổi giữa nhiều file không giữ nội dung hoặc zoom của file trước', async ({ page }) => {
    const image = sampleImage()
    const pdf = samplePdf()
    await upload(page, [image, pdf])
    await action(page, image.name, 'Xem trước')
    await expectImage(page)
    await control(page, 'Phóng to').click()
    await control(page, 'Đóng xem trước').click()
    await action(page, pdf.name, 'Xem trước')
    await expectPdfPage(page, 1, [255, 0, 0, 255])
    await expect(control(page, 'Đặt lại thu phóng')).toHaveText('100%')
    await control(page, 'Đóng xem trước').click()
    await action(page, image.name, 'Xem trước')
    await expectImage(page)
    await expect(control(page, 'Đặt lại thu phóng')).toHaveText('100%')
  })
})

test.describe('Thiết bị cảm ứng', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, colorScheme: 'dark' })
  test('Chạm một lần để xem ảnh trong Dark Mode; hộp thoại không tràn ngang', async ({ page }) => {
    const fixture = sampleImage()
    await upload(page, [fixture])
    await card(page, fixture.name).tap()
    await expectImage(page)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    const bounds = await viewer(page).boundingBox()
    expect(bounds.x).toBeGreaterThanOrEqual(0)
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(391)
    await control(page, 'Phóng to').tap()
    await expect(control(page, 'Đặt lại thu phóng')).toHaveText('125%')
    await control(page, 'Đóng xem trước').tap()
    await expect(modal(page)).toHaveCount(0)
  })
})
