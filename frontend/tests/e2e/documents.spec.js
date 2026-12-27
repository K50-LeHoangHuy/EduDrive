import { test, expect } from "@playwright/test";

test.describe("Khởi động EduDrive", () => {
  test("Trang chủ hiển thị thành công", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/EduDrive/i);

    await expect(page.getByRole("main")).toBeVisible();
  });

  test("Hiển thị nút tải tài liệu", async ({ page }) => {
    await page.goto("/");

    await expect(
      page
        .getByRole("button", {
          name: "Tải tài liệu lên",
          exact: true,
        })
        .first(),
    ).toBeVisible();
  });

  test("Truy cập thư viện chung", async ({ page }) => {
    await page.goto("/shared");

    await expect(page).toHaveURL(/\/shared$/);

    await expect(page.getByRole("main")).toBeVisible();
  });

  test("Truy cập trang yêu thích", async ({ page }) => {
    await page.goto("/favorites");

    await expect(page).toHaveURL(/\/favorites$/);

    await expect(page.getByRole("main")).toBeVisible();
  });

  test("Truy cập trang thùng rác", async ({ page }) => {
    await page.goto("/trash");

    await expect(page).toHaveURL(/\/trash$/);

    await expect(page.getByRole("main")).toBeVisible();
  });

  test("Không phát sinh lỗi JavaScript khi mở trang", async ({ page }) => {
    const errors = [];

    page.on("pageerror", (error) => {
      errors.push(error.message);
    });

    await page.goto("/");

    await expect(page.getByRole("main")).toBeVisible();

    expect(errors).toEqual([]);
  });
});
