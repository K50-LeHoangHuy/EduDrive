import { expect } from '@playwright/test'
import { Buffer } from 'node:buffer'
import { readFile } from 'node:fs/promises'

export const main = page => page.getByRole('main')
export const modal = page => page.getByRole('dialog')
export const menu = page => page.locator('[aria-label="Thao tác tài liệu"]')
export const item = (page, name) => main(page).getByRole('button', {
  name: 'Thao tác với ' + name, exact: true,
})
export const names = page => main(page).getByRole('button', { name: /^Thao tác với / })
export const button = (scope, name) => scope.getByRole('button', { name, exact: true })
export const search = page => page.getByRole('searchbox', { name: 'Tìm kiếm tài liệu' })
export const filter = page => page.getByRole('combobox', { name: 'Lọc định dạng' })
export const sort = page => page.getByRole('combobox', { name: 'Sắp xếp tài liệu' })
export const file = (name, content = 'EduDrive test', mimeType = 'text/plain') => ({
  name, mimeType, buffer: Buffer.from(content),
})

export async function navigate(page, label) {
  await page.getByRole('link', { name: label, exact: true }).click()
  await expect(main(page).getByRole('heading', { name: label, exact: true })).toBeVisible()
}

export async function createFolder(page, name) {
  await button(main(page), 'Thư mục mới').click()
  await modal(page).getByLabel('Tên thư mục', { exact: true }).fill(name)
  await button(modal(page), 'Tạo thư mục').click()
  await expect(modal(page)).toHaveCount(0)
  await expect(item(page, name)).toBeVisible()
}

export async function openFolder(page, name) {
  await main(page).getByTitle(name, { exact: true }).click()
  await expect(page).toHaveURL(/\?folder=/)
  await expect(page.getByRole('navigation', { name: 'Đường dẫn thư mục' })
    .getByRole('button', { name, exact: true })).toBeVisible()
}

export async function root(page, label = 'Tài liệu của tôi') {
  await page.getByRole('navigation', { name: 'Đường dẫn thư mục' })
    .getByRole('button', { name: label, exact: true }).click()
  await expect(page).not.toHaveURL(/\?folder=/)
}

export async function openUpload(page, fromSidebar = false) {
  await (fromSidebar
    ? button(page.getByRole('complementary'), 'Tải tài liệu lên')
    : button(main(page), 'Tải lên')).click()
  await expect(modal(page)).toBeVisible()
}

export async function upload(page, files) {
  await openUpload(page)
  await modal(page).locator('input[type=file]').setInputFiles(files)
  await button(modal(page), 'Tải lên (' + files.length + ')').click()
  await expect(modal(page)).toHaveCount(0)
  for (const f of files) await expect(item(page, f.name)).toBeVisible()
}

export async function action(page, name, label) {
  await item(page, name).click()
  await expect(menu(page)).toBeVisible()
  await button(menu(page), label).click()
  await expect(menu(page)).toHaveCount(0)
}

export async function confirm(page, label) {
  await expect(modal(page)).toBeVisible()
  await button(modal(page), label).click()
  await expect(modal(page)).toHaveCount(0)
}

export async function trash(page, name) {
  await action(page, name, 'Chuyển vào thùng rác')
  await confirm(page, 'Chuyển vào thùng rác')
  await expect(item(page, name)).toHaveCount(0)
}

export async function restore(page, name) {
  await action(page, name, 'Khôi phục')
  await confirm(page, 'Khôi phục')
  await expect(item(page, name)).toHaveCount(0)
}

export async function rename(page, name, newBase) {
  await action(page, name, 'Đổi tên')
  await modal(page).getByLabel('Tên mới', { exact: true }).fill(newBase)
  await confirm(page, 'Lưu thay đổi')
}

export async function chooseMove(page, targetPath) {
  // Nút đích chứa đường dẫn; sau khi chọn có thêm chữ "Đã chọn".
  await button(modal(page), targetPath).click()
}

export async function assertOrder(page, expected) {
  await expect(names(page)).toHaveCount(expected.length)
  await expect.poll(async () => {
    const labels = await names(page).evaluateAll(nodes => nodes.map(node => node.getAttribute('aria-label')))
    return labels.map(label => label.slice('Thao tác với '.length))
  }).toEqual(expected)
}

export async function assertDownload(page, name, expectedText) {
  const event = page.waitForEvent('download')
  await action(page, name, 'Tải xuống')
  const download = await event
  expect(download.suggestedFilename()).toBe(name)
  expect(await download.failure()).toBeNull()
  expect(await readFile(await download.path(), 'utf8')).toBe(expectedText)
}

export async function dropFile(page, name, size, content = 'drop') {
  // Tạo File ngay trong Chromium để kiểm tra biên 100 MB mà không gửi
  // hơn 100 MB từ Node sang trình duyệt hoặc tạo file lớn trên ổ đĩa.
  const transfer = await page.evaluateHandle(({ name, size, content }) => {
    const data = new DataTransfer()
    const blob = size === null ? content : new Uint8Array(size)
    data.items.add(new File([blob], name, { type: 'text/plain' }))
    return data
  }, { name, size, content })
  const zone = modal(page).getByText('Kéo thả tài liệu vào đây', { exact: true })
  try {
    await zone.dispatchEvent('dragover', { dataTransfer: transfer })
    await zone.dispatchEvent('drop', { dataTransfer: transfer })
  } finally {
    await transfer.dispose()
  }
}
