import { test, expect } from '@playwright/test'
import {
  main, modal, menu, item, button, search, filter, sort, file,
  navigate, createFolder, openFolder, root, openUpload, upload,
  action, confirm, rename, chooseMove, assertOrder, assertDownload, dropFile,
} from './helpers.js'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test.describe('Quản lý thư mục', () => {
  test('Tạo thư mục và thư mục con; điều hướng Back/Forward', async ({ page }) => {
    await createFolder(page, 'Bài giảng')
    await openFolder(page, 'Bài giảng')
    await createFolder(page, 'Chương 1')
    await openFolder(page, 'Chương 1')
    await expect(main(page).getByRole('heading', { name: 'Chưa có tài liệu' })).toBeVisible()
    await page.goBack()
    await expect(item(page, 'Chương 1')).toBeVisible()
    await page.goForward()
    await expect(item(page, 'Chương 1')).toHaveCount(0)
    await root(page)
    await expect(item(page, 'Bài giảng')).toBeVisible()
  })

  test('Không cho tạo tên rỗng hoặc chỉ có khoảng trắng', async ({ page }) => {
    await button(main(page), 'Thư mục mới').click()
    const submit = button(modal(page), 'Tạo thư mục')
    await expect(submit).toBeDisabled()
    await modal(page).getByLabel('Tên thư mục').fill('   ')
    await expect(submit).toBeDisabled()
    await button(modal(page), 'Hủy').click()
    await expect(main(page).getByRole('heading', { name: 'Chưa có tài liệu' })).toBeVisible()
  })

  test('Từ chối ký tự không hợp lệ', async ({ page }) => {
    await button(main(page), 'Thư mục mới').click()
    await modal(page).getByLabel('Tên thư mục').fill('a/b')
    await button(modal(page), 'Tạo thư mục').click()
    await expect(modal(page).getByRole('alert')).toHaveText('Tên chứa ký tự không hợp lệ.')
    await button(modal(page), 'Hủy').click()
    await expect(item(page, 'a/b')).toHaveCount(0)
  })

  test('Từ chối trùng tên không phân biệt hoa thường', async ({ page }) => {
    await createFolder(page, 'Documents')
    await button(main(page), 'Thư mục mới').click()
    await modal(page).getByLabel('Tên thư mục').fill('documents')
    await button(modal(page), 'Tạo thư mục').click()
    await expect(modal(page).getByRole('alert')).toHaveText('Tên này đã tồn tại trong thư mục.')
    await button(modal(page), 'Hủy').click()
    await assertOrder(page, ['Documents'])
  })

  test('Hai thư viện tách biệt và không mất dữ liệu khi chuyển trang', async ({ page }) => {
    await createFolder(page, 'Riêng tư')
    await navigate(page, 'Thư viện chung')
    await expect(item(page, 'Riêng tư')).toHaveCount(0)
    await createFolder(page, 'Dùng chung')
    await navigate(page, 'Tài liệu của tôi')
    await expect(item(page, 'Riêng tư')).toBeVisible()
    await expect(item(page, 'Dùng chung')).toHaveCount(0)
    await navigate(page, 'Thư viện chung')
    await expect(item(page, 'Dùng chung')).toBeVisible()
  })
})

test.describe('Tải tài liệu', () => {
  test('Chọn nhiều file và kiểm tra tên, số lượng, dung lượng', async ({ page }) => {
    await openUpload(page, true)
    await expect(button(modal(page), 'Tải lên (0)')).toBeDisabled()
    const chooserEvent = page.waitForEvent('filechooser')
    await button(modal(page), 'Chọn tài liệu').click()
    const chooser = await chooserEvent
    await chooser.setFiles([file('a.txt', 'abc'), file('b.txt', '12345')])
    await expect(modal(page).getByText('2 tài liệu đã chọn')).toBeVisible()
    await expect(modal(page).getByText('Tổng: 8 B', { exact: true })).toBeVisible()
    await confirm(page, 'Tải lên (2)')
    await assertOrder(page, ['a.txt', 'b.txt'])
    await expect(main(page).getByText('2 tài liệu', { exact: true })).toBeVisible()
  })

  test('Bỏ chọn một file trước khi tải', async ({ page }) => {
    await openUpload(page)
    await modal(page).locator('input[type=file]').setInputFiles([file('a.txt'), file('b.txt')])
    await button(modal(page), 'Bỏ chọn a.txt').click()
    await confirm(page, 'Tải lên (1)')
    await assertOrder(page, ['b.txt'])
  })

  test('Hủy hộp thoại không thêm tài liệu', async ({ page }) => {
    await openUpload(page)
    await modal(page).locator('input[type=file]').setInputFiles(file('huy.txt'))
    await button(modal(page), 'Hủy').click()
    await expect(modal(page)).toHaveCount(0)
    await expect(item(page, 'huy.txt')).toHaveCount(0)
  })

  test('Kéo thả file vào hộp thoại', async ({ page }) => {
    await openUpload(page)
    await dropFile(page, 'drop.txt', null)
    await expect(modal(page).getByText('drop.txt', { exact: true })).toBeVisible()
    await confirm(page, 'Tải lên (1)')
    await assertDownload(page, 'drop.txt', 'drop')
  })

  test('Chấp nhận đúng giới hạn 100 MB', async ({ page }) => {
    await openUpload(page)
    await dropFile(page, 'limit.txt', 100 * 1024 * 1024)
    await expect(modal(page).getByText('Tổng: 100 MB', { exact: true })).toBeVisible()
    await expect(button(modal(page), 'Tải lên (1)')).toBeEnabled()
    await confirm(page, 'Tải lên (1)')
    await expect(item(page, 'limit.txt')).toBeVisible()
  })

  test('Từ chối 100 MB cộng 1 byte', async ({ page }) => {
    await openUpload(page)
    await dropFile(page, 'too-large.txt', 100 * 1024 * 1024 + 1)
    await expect(modal(page).getByRole('alert')).toContainText('vượt quá 100 MB.')
    await expect(button(modal(page), 'Tải lên (0)')).toBeDisabled()
    await button(modal(page), 'Hủy').click()
    await expect(item(page, 'too-large.txt')).toHaveCount(0)
  })

  test('Từ chối file trùng tên trong hàng chờ', async ({ page }) => {
    await openUpload(page)
    const input = modal(page).locator('input[type=file]')
    await input.setInputFiles(file('a.txt'))
    await input.setInputFiles(file('A.txt'))
    await expect(modal(page).getByRole('alert')).toContainText('đã được chọn.')
    await confirm(page, 'Tải lên (1)')
    await assertOrder(page, ['a.txt'])
  })

  test('Từ chối file trùng tên trong thư mục, không ghi đè file gốc', async ({ page }) => {
    await upload(page, [file('a.txt', 'ban-goc')])
    await openUpload(page)
    await modal(page).locator('input[type=file]').setInputFiles(file('a.txt', 'ban-moi'))
    await button(modal(page), 'Tải lên (1)').click()
    await expect(modal(page).getByRole('alert')).toContainText('đã tồn tại trong thư mục.')
    await button(modal(page), 'Hủy').click()
    await assertOrder(page, ['a.txt'])
    await assertDownload(page, 'a.txt', 'ban-goc')
  })

  test('Nút tải lên Sidebar đưa file vào đúng thư mục đang mở', async ({ page }) => {
    await createFolder(page, 'Bài giảng')
    await openFolder(page, 'Bài giảng')
    await openUpload(page, true)
    await expect(modal(page).getByText('Vị trí lưu: Tài liệu của tôi / Bài giảng')).toBeVisible()
    await modal(page).locator('input[type=file]').setInputFiles(file('con.txt'))
    await confirm(page, 'Tải lên (1)')
    await expect(item(page, 'con.txt')).toBeVisible()
    await root(page)
    await expect(item(page, 'con.txt')).toHaveCount(0)
    await openFolder(page, 'Bài giảng')
    await expect(item(page, 'con.txt')).toBeVisible()
  })

  test('Tải tài liệu vào thư viện chung', async ({ page }) => {
    await navigate(page, 'Thư viện chung')
    await upload(page, [file('shared.txt')])
    await navigate(page, 'Tài liệu của tôi')
    await expect(item(page, 'shared.txt')).toHaveCount(0)
    await navigate(page, 'Thư viện chung')
    await expect(item(page, 'shared.txt')).toBeVisible()
  })

  test('Nút tải lên Sidebar từ trang Gần đây chuyển về thư viện cá nhân', async ({ page }) => {
    await navigate(page, 'Gần đây')
    await openUpload(page, true)
    await expect(page).toHaveURL(/\/$/)
    await expect(modal(page).getByText('Vị trí lưu: Tài liệu của tôi')).toBeVisible()
    await button(modal(page), 'Hủy').click()
  })
})

test.describe('Hiển thị, tìm kiếm, lọc và sắp xếp', () => {
  test('List/Grid thay đổi và hiển thị đúng định dạng', async ({ page }) => {
    await upload(page, [file('slide.pptx'), file('giao-trinh.pdf')])
    await expect(button(main(page), 'Tên')).toBeVisible()
    await expect(main(page).locator('span').filter({ hasText: /^PDF$/ })).toBeVisible()
    await expect(main(page).getByText('PPTX', { exact: true })).toBeVisible()
    await button(main(page), 'Dạng lưới').click()
    await expect(button(main(page), 'Dạng lưới')).toHaveAttribute('aria-pressed', 'true')
    await expect(button(main(page), 'Tên')).toHaveCount(0)
    await assertOrder(page, ['giao-trinh.pdf', 'slide.pptx'])
    await button(main(page), 'Danh sách').click()
    await expect(button(main(page), 'Tên')).toBeVisible()
  })

  test('Tìm không dấu, không phân biệt hoa thường và tìm trong thư mục con', async ({ page }) => {
    await createFolder(page, 'Môn học')
    await openFolder(page, 'Môn học')
    await upload(page, [file('Đề thi cuối kỳ.pdf')])
    await root(page)
    await search(page).fill('DE THI')
    await assertOrder(page, ['Đề thi cuối kỳ.pdf'])
    await search(page).fill('đề thi')
    await assertOrder(page, ['Đề thi cuối kỳ.pdf'])
    await search(page).fill('khong-co')
    await expect(main(page).getByRole('heading', { name: 'Không tìm thấy tài liệu' })).toBeVisible()
    // Hai nút xóa bộ lọc có cùng tên trong trạng thái không có kết quả.
    await button(main(page), 'Xóa tìm kiếm và bộ lọc').first().click()
    await expect(search(page)).toHaveValue('')
    await assertOrder(page, ['Môn học'])
  })

  test('Lọc định dạng và kết hợp tìm kiếm', async ({ page }) => {
    await createFolder(page, 'Tài liệu')
    await upload(page, [file('Ôn tập.pdf'), file('Ôn tập.docx'), file('Khác.pdf')])
    await filter(page).selectOption('pdf')
    await assertOrder(page, ['Khác.pdf', 'Ôn tập.pdf'])
    await search(page).fill('on tap')
    await assertOrder(page, ['Ôn tập.pdf'])
    await filter(page).selectOption('word')
    await assertOrder(page, ['Ôn tập.docx'])
    await button(main(page), 'Xóa tìm kiếm và bộ lọc').click()
    await filter(page).selectOption('folder')
    await assertOrder(page, ['Tài liệu'])
    await button(main(page), 'Xóa bộ lọc').click()
    await expect(filter(page)).toHaveValue('all')
  })

  test('Sắp xếp A-Z, Z-A và thư mục luôn trước file', async ({ page }) => {
    await createFolder(page, 'Z folder')
    await upload(page, [file('b.txt'), file('a.txt')])
    await sort(page).selectOption('name-asc')
    await assertOrder(page, ['Z folder', 'a.txt', 'b.txt'])
    await button(main(page), 'Tên').click()
    await expect(sort(page)).toHaveValue('name-desc')
    await assertOrder(page, ['Z folder', 'b.txt', 'a.txt'])
  })

  test('Sắp xếp dung lượng tăng và giảm', async ({ page }) => {
    await upload(page, [file('a.txt', '12345'), file('z.txt', '1')])
    await sort(page).selectOption('size-asc')
    await assertOrder(page, ['z.txt', 'a.txt'])
    await button(main(page), 'Dung lượng').click()
    await expect(sort(page)).toHaveValue('size-desc')
    await assertOrder(page, ['a.txt', 'z.txt'])
  })

  test('Sắp xếp ngày cập nhật mới và cũ', async ({ page }) => {
    await upload(page, [file('z.txt')])
    // Hai thao tác tải riêng, qua tương tác UI, có thời điểm khác nhau.
    await upload(page, [file('a.txt')])
    await sort(page).selectOption('date-asc')
    await assertOrder(page, ['z.txt', 'a.txt'])
    await sort(page).selectOption('date-desc')
    await assertOrder(page, ['a.txt', 'z.txt'])
  })

  test('Thống kê số lượng và dung lượng theo kết quả lọc', async ({ page }) => {
    await createFolder(page, 'Môn học')
    await upload(page, [file('a.pdf', '123'), file('b.txt', '12345')])
    await expect(main(page).getByText('1 thư mục', { exact: true })).toBeVisible()
    await expect(main(page).getByText('2 tài liệu', { exact: true })).toBeVisible()
    await expect(main(page).getByText('8 B', { exact: true })).toBeVisible()
    await filter(page).selectOption('pdf')
    await expect(main(page).getByText('0 thư mục', { exact: true })).toBeVisible()
    await expect(main(page).getByText('1 tài liệu', { exact: true })).toBeVisible()
  })
})

test.describe('Menu và thao tác tài liệu', () => {
  test('Mở ba chấm, đóng bằng Escape và nhấn bên ngoài', async ({ page }) => {
    await createFolder(page, 'Môn học')
    await item(page, 'Môn học').click()
    await expect(menu(page)).toBeVisible()
    await expect(button(menu(page), 'Đổi tên')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(menu(page)).toHaveCount(0)
    await item(page, 'Môn học').click()
    await expect(menu(page)).toBeVisible()
    await main(page).getByRole('heading', { name: 'Tài liệu của tôi' }).click()
    await expect(menu(page)).toHaveCount(0)
  })

  test('Chuột phải và menu Grid không vượt khỏi viewport', async ({ page }) => {
    await createFolder(page, 'Môn học')
    await button(main(page), 'Dạng lưới').click()
    await main(page).getByTitle('Môn học', { exact: true }).click({ button: 'right' })
    await expect(menu(page)).toBeVisible()
    const box = await menu(page).boundingBox()
    const viewport = page.viewportSize()
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.y).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width)
    expect(box.y + box.height).toBeLessThanOrEqual(viewport.height)
  })

  test('Đổi tên thư mục, mở thư mục đã đổi tên', async ({ page }) => {
    await createFolder(page, 'Cũ')
    await rename(page, 'Cũ', 'Mới')
    await expect(item(page, 'Cũ')).toHaveCount(0)
    await openFolder(page, 'Mới')
  })

  test('Đổi tên file giữ nguyên phần mở rộng và nội dung tải xuống', async ({ page }) => {
    await upload(page, [file('cu.txt', 'original-content')])
    await rename(page, 'cu.txt', 'moi')
    await expect(item(page, 'cu.txt')).toHaveCount(0)
    await expect(item(page, 'moi.txt')).toBeVisible()
    await assertDownload(page, 'moi.txt', 'original-content')
  })

  test('Đổi tên trùng bị từ chối; hủy giữ nguyên dữ liệu', async ({ page }) => {
    await createFolder(page, 'A')
    await createFolder(page, 'B')
    await action(page, 'A', 'Đổi tên')
    await modal(page).getByLabel('Tên mới').fill('B')
    await button(modal(page), 'Lưu thay đổi').click()
    await expect(modal(page).getByRole('alert')).toHaveText('Tên này đã tồn tại trong thư mục.')
    await modal(page).getByLabel('Tên mới').fill('C')
    await button(modal(page), 'Hủy').click()
    await assertOrder(page, ['A', 'B'])
  })

  test('Di chuyển file vào thư mục và về gốc', async ({ page }) => {
    await createFolder(page, 'Bài giảng')
    await upload(page, [file('a.txt')])
    await action(page, 'a.txt', 'Di chuyển')
    await chooseMove(page, 'Tài liệu của tôi / Bài giảng')
    await confirm(page, 'Di chuyển')
    await expect(item(page, 'a.txt')).toHaveCount(0)
    await openFolder(page, 'Bài giảng')
    await expect(item(page, 'a.txt')).toBeVisible()
    await action(page, 'a.txt', 'Di chuyển')
    await chooseMove(page, 'Tài liệu của tôi')
    await confirm(page, 'Di chuyển')
    await expect(item(page, 'a.txt')).toHaveCount(0)
    await root(page)
    await expect(item(page, 'a.txt')).toBeVisible()
  })

  test('Di chuyển thư mục giữ cây con; không đưa chính nó hoặc con vào danh sách đích', async ({ page }) => {
    await createFolder(page, 'Cha')
    await createFolder(page, 'Đích')
    await openFolder(page, 'Cha')
    await createFolder(page, 'Con')
    await openFolder(page, 'Con')
    await upload(page, [file('a.txt')])
    await root(page)
    await action(page, 'Cha', 'Di chuyển')
    await expect(button(modal(page), 'Tài liệu của tôi / Cha')).toHaveCount(0)
    await expect(button(modal(page), 'Tài liệu của tôi / Cha / Con')).toHaveCount(0)
    await chooseMove(page, 'Tài liệu của tôi / Đích')
    await confirm(page, 'Di chuyển')
    await openFolder(page, 'Đích')
    await openFolder(page, 'Cha')
    await openFolder(page, 'Con')
    await expect(item(page, 'a.txt')).toBeVisible()
  })

  test('Di chuyển đến thư mục có tên trùng bị chặn', async ({ page }) => {
    await createFolder(page, 'Đích')
    await openFolder(page, 'Đích')
    await upload(page, [file('a.txt')])
    await root(page)
    await upload(page, [file('a.txt')])
    await action(page, 'a.txt', 'Di chuyển')
    await chooseMove(page, 'Tài liệu của tôi / Đích')
    await button(modal(page), 'Di chuyển').click()
    await expect(modal(page).getByRole('alert')).toHaveText('Tên này đã tồn tại trong thư mục.')
    await button(modal(page), 'Hủy').click()
    await expect(item(page, 'a.txt')).toBeVisible()
  })

  test('Thêm và bỏ yêu thích file; mở thư mục từ Yêu thích', async ({ page }) => {
    await createFolder(page, 'Môn học')
    await upload(page, [file('a.txt')])
    await action(page, 'a.txt', 'Thêm vào yêu thích')
    await action(page, 'Môn học', 'Thêm vào yêu thích')
    await navigate(page, 'Yêu thích')
    await assertOrder(page, ['Môn học', 'a.txt'])
    await action(page, 'a.txt', 'Bỏ yêu thích')
    await assertOrder(page, ['Môn học'])
    await openFolder(page, 'Môn học')
    await expect(main(page).getByRole('heading', { name: 'Tài liệu của tôi' })).toBeVisible()
  })

  test('Tải xuống và mở thư mục được ghi nhận trong Gần đây', async ({ page }) => {
    await createFolder(page, 'Môn học')
    await openFolder(page, 'Môn học')
    await upload(page, [file('a.txt', 'noi-dung')])
    await assertDownload(page, 'a.txt', 'noi-dung')
    await navigate(page, 'Gần đây')
    await assertOrder(page, ['Môn học', 'a.txt'])
    await openFolder(page, 'Môn học')
    await expect(item(page, 'a.txt')).toBeVisible()
  })

  test('Thông tin chi tiết hiển thị đúng tên, loại, vị trí và dung lượng', async ({ page }) => {
    await upload(page, [file('a.txt', '12345')])
    await action(page, 'a.txt', 'Thông tin chi tiết')
    await expect(modal(page).locator('dd')).toHaveText([
      'a.txt', 'TXT', '5 B', 'Tài liệu của tôi',
      /.+/, /.+/, 'Chưa có', 'Không',
    ])
    await button(modal(page), 'Đóng').last().click()
    await expect(modal(page)).toHaveCount(0)
  })
})
