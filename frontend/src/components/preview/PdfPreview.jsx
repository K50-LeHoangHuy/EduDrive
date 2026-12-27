import { useEffect, useEffectEvent, useRef, useState } from "react";

import { usePreviewWidth } from "../../hooks/usePreviewWidth";
import { getCanvasRatio, getPreviewScale } from "../../utils/previewUtils";
import PreviewToolbar from "./PreviewToolbar";
import PreviewMessage from "./PreviewMessage";

function PdfPage({ pdf, pageNumber, zoom, width, onReady }) {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("loading");
  const notifyReady = useEffectEvent(onReady);

  useEffect(() => {
    const canvas = canvasRef.current;

    let active = true;
    let renderTask;

    // Đánh dấu quá trình render mới đang được thực hiện.
    canvas.dataset.renderState = "rendering";

    // Render vào canvas tạm để giữ nguyên trang đang hiển thị.
    const temporaryCanvas = document.createElement("canvas");

    async function renderPage() {
      try {
        const page = await pdf.getPage(pageNumber);

        if (!active) return;

        const originalViewport = page.getViewport({
          scale: 1,
        });

        const scale = getPreviewScale(originalViewport.width, width, zoom);

        const viewport = page.getViewport({ scale });

        const ratio = getCanvasRatio(
          viewport.width,
          viewport.height,
          window.devicePixelRatio,
        );

        temporaryCanvas.width = Math.max(1, Math.floor(viewport.width * ratio));

        temporaryCanvas.height = Math.max(
          1,
          Math.floor(viewport.height * ratio),
        );

        renderTask = page.render({
          canvas: temporaryCanvas,
          viewport,
          transform: [ratio, 0, 0, ratio, 0, 0],
          background: "#ffffff",
        });

        await renderTask.promise;

        if (!active) return;

        // Chỉ cập nhật canvas chính khi trang mới render xong.
        canvas.width = temporaryCanvas.width;
        canvas.height = temporaryCanvas.height;

        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;

        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Không thể khởi tạo canvas.");
        }

        context.drawImage(temporaryCanvas, 0, 0);

        // Ghi nhận thông số của nội dung đã render thành công.
        // Các thông số này giúp kiểm thử phân biệt nội dung cũ
        // với nội dung mới sau khi chuyển trang, zoom hoặc resize.
        canvas.dataset.renderedPage = String(pageNumber);
        canvas.dataset.renderedZoom = String(zoom);
        canvas.dataset.renderedWidth = String(width);
        canvas.dataset.renderState = "ready";

        setStatus("ready");
        notifyReady();
      } catch {
        if (active) {
          canvas.dataset.renderState = "error";
          setStatus("error");
        }
      } finally {
        // Giải phóng bộ nhớ của canvas tạm.
        temporaryCanvas.width = 0;
        temporaryCanvas.height = 0;
      }
    }

    renderPage();

    return () => {
      active = false;
      renderTask?.cancel();
    };
  }, [pdf, pageNumber, width, zoom]);

  return (
    <>
      {status === "loading" && (
        <PreviewMessage loading title="Đang hiển thị trang…" />
      )}

      {status === "error" && (
        <PreviewMessage title="Không thể hiển thị trang PDF">
          Hãy thử chuyển trang khác hoặc tải xuống tài liệu.
        </PreviewMessage>
      )}

      <div
        className={
          status === "ready"
            ? "flex min-w-full w-max min-h-full items-start justify-center"
            : "hidden"
        }
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`Trang PDF ${pageNumber}`}
          className="block shrink-0 bg-white shadow-md"
        />
      </div>
    </>
  );
}

export default function PdfPreview({ item, onReady }) {
  const [pdf, setPdf] = useState(null);
  const [error, setError] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(100);

  const { ref, width } = usePreviewWidth();

  useEffect(() => {
    let active = true;
    let task;

    async function loadPdf() {
      try {
        const { getDocument, GlobalWorkerOptions, version } =
          await import("pdfjs-dist");

        if (!active) return;

        const data = await item.file.arrayBuffer();

        if (!active) return;

        const assets = new URL(
          `${import.meta.env.BASE_URL}pdfjs/${version}/`,
          document.baseURI,
        ).href;

        GlobalWorkerOptions.workerSrc = assets + "pdf.worker.min.mjs";

        task = getDocument({
          data,
          cMapUrl: assets + "cmaps/",
          cMapPacked: true,
          standardFontDataUrl: assets + "standard_fonts/",
          wasmUrl: assets + "wasm/",
          iccUrl: assets + "iccs/",
          enableXfa: false,
        });

        const loaded = await task.promise;

        if (active) {
          setPdf(loaded);
        }
      } catch (err) {
        if (active) {
          setError(
            err?.name === "PasswordException"
              ? "PDF được bảo vệ bằng mật khẩu. Hãy tải xuống để mở bằng trình đọc PDF phù hợp."
              : "File có thể bị lỗi hoặc không phải PDF hợp lệ. Bạn vẫn có thể tải xuống.",
          );
        }
      }
    }

    loadPdf();

    return () => {
      active = false;
      task?.destroy().catch(() => {});
    };
  }, [item.file]);

  return (
    <>
      <PreviewToolbar
        zoom={zoom}
        onZoomChange={setZoom}
        pageNumber={pageNumber}
        pageCount={pdf?.numPages}
        onPageChange={setPageNumber}
        disabled={!pdf}
      />

      <div
        ref={ref}
        data-testid="pdf-preview-viewport"
        style={{
          scrollbarGutter: "stable",
        }}
        className="min-h-0 min-w-0 flex-1 overflow-auto bg-[var(--background)] p-4 sm:p-5"
      >
        {error ? (
          <PreviewMessage title="Không thể mở PDF">{error}</PreviewMessage>
        ) : !pdf || !width ? (
          <PreviewMessage loading title="Đang tải PDF…" />
        ) : (
          <PdfPage
            pdf={pdf}
            pageNumber={pageNumber}
            zoom={zoom}
            width={width}
            onReady={onReady}
          />
        )}
      </div>
    </>
  );
}
