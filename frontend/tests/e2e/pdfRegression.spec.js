import { expect, test } from "@playwright/test";
import { action, button, upload } from "./helpers.js";
import { largePdf } from "./pdfRegressionFixtures.js";

const RED = [255, 0, 0, 255];
const BLUE = [0, 0, 255, 255];
const GREEN = [0, 255, 0, 255];

const viewer = (page) =>
  page.getByRole("dialog", {
    name: "Xem trước tài liệu",
  });

const control = (page, label) => button(viewer(page), label);

const pdfCanvas = (page) => viewer(page).locator('canvas[role="img"]');

test.setTimeout(60000);

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({
    width: 1280,
    height: 800,
  });

  await page.goto("/");
});

async function openLargePdf(page) {
  const fixture = largePdf();

  await upload(page, [fixture]);

  await action(page, fixture.name, "Xem trước");

  await expect(viewer(page)).toBeVisible();
}

// Chờ canvas render đúng trang, mức zoom và chiều rộng hiện tại.
// Không chỉ kiểm tra canvas đã xuất hiện vì canvas có thể
// vẫn đang hiển thị nội dung của lần render trước.
async function waitForPdfRender(page, expectedPage, expectedZoom) {
  const canvas = pdfCanvas(page);

  await expect(canvas).toBeVisible({
    timeout: 15000,
  });

  await expect
    .poll(
      () =>
        canvas.evaluate(
          (element, expected) => {
            const viewport = element.closest(
              '[data-testid="pdf-preview-viewport"]',
            );

            if (!viewport) return false;

            const style = window.getComputedStyle(viewport);

            const paddingLeft = Number.parseFloat(style.paddingLeft) || 0;

            const paddingRight = Number.parseFloat(style.paddingRight) || 0;

            const currentWidth = Math.max(
              0,
              Math.floor(viewport.clientWidth - paddingLeft - paddingRight),
            );

            const renderedWidth = Number(element.dataset.renderedWidth);

            return (
              element.dataset.renderState === "ready" &&
              Number(element.dataset.renderedPage) === expected.pageNumber &&
              Number(element.dataset.renderedZoom) === expected.zoom &&
              currentWidth > 0 &&
              renderedWidth > 0 &&
              Math.abs(renderedWidth - currentWidth) <= 1 &&
              element.width > 0 &&
              element.height > 0
            );
          },
          {
            pageNumber: expectedPage,
            zoom: expectedZoom,
          },
        ),
      {
        timeout: 15000,
        message:
          "Canvas phải render hoàn tất đúng trang, mức zoom và chiều rộng hiện tại",
      },
    )
    .toBe(true);

  return canvas;
}

async function expectPdfPage(page, number, color, zoom = 100) {
  await waitForPdfRender(page, number, zoom);

  const canvas = viewer(page).getByRole("img", {
    name: `Trang PDF ${number}`,
    exact: true,
  });

  await expect(canvas).toBeVisible({
    timeout: 15000,
  });

  await expect
    .poll(
      () =>
        canvas.evaluate((element) => {
          if (!element.width || !element.height) {
            return null;
          }

          const context = element.getContext("2d");

          if (!context) return null;

          return Array.from(
            context.getImageData(
              Math.floor(element.width / 2),
              Math.floor(element.height / 2),
              1,
              1,
            ).data,
          );
        }),
      {
        timeout: 15000,
      },
    )
    .toEqual(color);

  return canvas;
}

// Theo dõi canvas qua nhiều khung hình liên tiếp.
// Phát hiện canvas biến mất, bị xóa hoặc thay đổi kích thước
// ngoài ý muốn sau khi render đã hoàn tất.
async function observeCanvas(page, duration = 1500) {
  return pdfCanvas(page).evaluate((canvas, observationTime) => {
    return new Promise((resolve) => {
      const startedAt = performance.now();

      let frames = 0;
      let hiddenFrames = 0;
      let emptyFrames = 0;
      let sizeChanges = 0;
      let disconnectedFrames = 0;

      let previousWidth = canvas.width;
      let previousHeight = canvas.height;

      function inspect() {
        frames++;

        const bounds = canvas.getBoundingClientRect();
        const style = window.getComputedStyle(canvas);

        if (!canvas.isConnected) {
          disconnectedFrames++;
        }

        if (
          bounds.width === 0 ||
          bounds.height === 0 ||
          style.display === "none" ||
          style.visibility === "hidden"
        ) {
          hiddenFrames++;
        }

        if (canvas.width === 0 || canvas.height === 0) {
          emptyFrames++;
        }

        if (
          canvas.width !== previousWidth ||
          canvas.height !== previousHeight
        ) {
          sizeChanges++;
        }

        previousWidth = canvas.width;
        previousHeight = canvas.height;

        if (performance.now() - startedAt < observationTime) {
          requestAnimationFrame(inspect);
        } else {
          resolve({
            frames,
            hiddenFrames,
            emptyFrames,
            sizeChanges,
            disconnectedFrames,
          });
        }
      }

      requestAnimationFrame(inspect);
    });
  }, duration);
}

async function expectStableCanvas(page) {
  const result = await observeCanvas(page);

  expect(result.frames).toBeGreaterThan(1);

  expect(result.hiddenFrames).toBe(0);
  expect(result.emptyFrames).toBe(0);
  expect(result.disconnectedFrames).toBe(0);
  expect(result.sizeChanges).toBe(0);
}

async function zoomTo200(page) {
  for (let index = 0; index < 4; index++) {
    await control(page, "Phóng to").click();
  }

  await expect(control(page, "Đặt lại thu phóng")).toHaveText("200%");
}

test.describe("Hồi quy lỗi giật chớp PDF khổ lớn", () => {
  test("PDF khổ lớn hiển thị ổn định ở mức 100%", async ({ page }) => {
    await openLargePdf(page);

    await expectPdfPage(page, 1, RED, 100);

    await expect(control(page, "Đặt lại thu phóng")).toHaveText("100%");

    await expectStableCanvas(page);
  });

  test("PDF khổ lớn hiển thị ổn định ở mức 200%", async ({ page }) => {
    await openLargePdf(page);

    const canvas = await expectPdfPage(page, 1, RED, 100);

    const original = await canvas.boundingBox();

    await zoomTo200(page);

    await expectPdfPage(page, 1, RED, 200);

    await expect
      .poll(async () => {
        return (await canvas.boundingBox()).width;
      })
      .toBeGreaterThan(original.width);

    await expectStableCanvas(page);

    await expect(control(page, "Phóng to")).toBeDisabled();
  });

  test("Chuyển đổi giữa trang lớn và trang nhỏ không gây giật chớp", async ({
    page,
  }) => {
    await openLargePdf(page);

    await expectPdfPage(page, 1, RED, 100);
    await expectStableCanvas(page);

    await control(page, "Trang sau").click();

    await expectPdfPage(page, 2, BLUE, 100);
    await expectStableCanvas(page);

    await control(page, "Trang sau").click();

    await expectPdfPage(page, 3, GREEN, 100);
    await expectStableCanvas(page);

    await control(page, "Trang trước").click();

    await expectPdfPage(page, 2, BLUE, 100);

    await control(page, "Trang trước").click();

    await expectPdfPage(page, 1, RED, 100);
    await expectStableCanvas(page);
  });

  test("Canvas không bị hủy hoặc ẩn khi chuyển trang và thu phóng", async ({
    page,
  }) => {
    await openLargePdf(page);

    const canvas = await expectPdfPage(page, 1, RED, 100);

    // Đánh dấu chính canvas đang hiển thị.
    await canvas.evaluate((element) => {
      element.dataset.regressionCanvas = "original";
    });

    const originalWidth = (await canvas.boundingBox()).width;

    await control(page, "Phóng to").click();

    await expectPdfPage(page, 1, RED, 125);

    await expect
      .poll(async () => {
        return (await canvas.boundingBox()).width;
      })
      .toBeGreaterThan(originalWidth);

    await expect(canvas).toHaveAttribute("data-regression-canvas", "original");

    await control(page, "Trang sau").click();

    const secondPage = await expectPdfPage(page, 2, BLUE, 125);

    await expect(secondPage).toHaveAttribute(
      "data-regression-canvas",
      "original",
    );

    await expectStableCanvas(page);
  });

  test("Thay đổi kích thước cửa sổ khi đọc PDF khổ lớn", async ({ page }) => {
    await openLargePdf(page);

    const canvas = await expectPdfPage(page, 1, RED, 100);

    const original = await canvas.boundingBox();

    await page.setViewportSize({
      width: 900,
      height: 650,
    });

    await expectPdfPage(page, 1, RED, 100);

    await expect
      .poll(async () => {
        return (await canvas.boundingBox()).width;
      })
      .toBeLessThan(original.width);

    await expectStableCanvas(page);

    await page.setViewportSize({
      width: 1280,
      height: 800,
    });

    await expectPdfPage(page, 1, RED, 100);

    await expect
      .poll(async () => {
        return (await canvas.boundingBox()).width;
      })
      .toBeCloseTo(original.width, 0);

    await expectStableCanvas(page);
  });

  test("Bật và tắt toàn màn hình ở mức zoom 200%", async ({ page }) => {
    await openLargePdf(page);

    const canvas = await expectPdfPage(page, 1, RED, 100);

    const initialWidth = (await canvas.boundingBox()).width;

    await canvas.evaluate((element) => {
      element.dataset.regressionCanvas = "original";
    });

    await zoomTo200(page);

    // Chờ đúng nội dung đã render ở mức zoom 200%.
    await expectPdfPage(page, 1, RED, 200);

    await expect
      .poll(async () => {
        return (await canvas.boundingBox()).width;
      })
      .toBeGreaterThan(initialWidth);

    await expectStableCanvas(page);

    const before = await viewer(page).boundingBox();

    const beforeCanvasWidth = (await canvas.boundingBox()).width;

    await control(page, "Toàn màn hình").click();

    await expect(control(page, "Thu về cửa sổ")).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await expect
      .poll(async () => {
        return (await viewer(page).boundingBox()).width;
      })
      .toBeGreaterThan(before.width);

    // Chờ PDF render theo chiều rộng toàn màn hình.
    await expectPdfPage(page, 1, RED, 200);

    await expect
      .poll(async () => {
        return (await canvas.boundingBox()).width;
      })
      .toBeGreaterThan(beforeCanvasWidth);

    await expect(canvas).toHaveAttribute("data-regression-canvas", "original");

    await expectStableCanvas(page);

    await control(page, "Thu về cửa sổ").click();

    await expect
      .poll(async () => {
        return (await viewer(page).boundingBox()).width;
      })
      .toBeCloseTo(before.width, 0);

    // Chờ PDF render theo chiều rộng cửa sổ ban đầu.
    await expectPdfPage(page, 1, RED, 200);

    await expect
      .poll(async () => {
        return (await canvas.boundingBox()).width;
      })
      .toBeCloseTo(beforeCanvasWidth, 0);

    await expect(canvas).toHaveAttribute("data-regression-canvas", "original");

    await expectStableCanvas(page);

    await expect(control(page, "Đặt lại thu phóng")).toHaveText("200%");
  });
});
