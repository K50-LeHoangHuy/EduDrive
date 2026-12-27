import { useState } from 'react'
import { useObjectUrl } from '../../hooks/useObjectUrl'
import { usePreviewWidth } from '../../hooks/usePreviewWidth'
import { getPreviewMimeType, getPreviewScale } from '../../utils/previewUtils'
import PreviewToolbar from './PreviewToolbar'
import PreviewMessage from './PreviewMessage'

export default function ImagePreview({ item, onReady }) {
  const [zoom, setZoom] = useState(100)
  const [dimensions, setDimensions] = useState(null)
  const [failed, setFailed] = useState(false)
  const imageRef = useObjectUrl(item.file, getPreviewMimeType(item.name))
  const { ref, width } = usePreviewWidth()

  const scale = dimensions ? getPreviewScale(dimensions.width, width, zoom) : 0

  function handleLoad(event) {
    const image = event.currentTarget
    if (!image.naturalWidth || !image.naturalHeight) {
      setFailed(true)
      return
    }
    setDimensions({ width: image.naturalWidth, height: image.naturalHeight })
    setFailed(false)
    onReady()
  }

  return (
    <>
      <PreviewToolbar zoom={zoom} onZoomChange={setZoom}
        disabled={!dimensions || failed} />
      <div ref={ref} className="min-h-0 min-w-0 flex-1 overflow-auto bg-[var(--background)] p-4">
        {failed ? (
          <PreviewMessage title="Không thể mở hình ảnh">
            File có thể bị lỗi hoặc không đúng định dạng. Bạn vẫn có thể tải xuống.
          </PreviewMessage>
        ) : !dimensions && (
          <PreviewMessage loading title="Đang tải hình ảnh…" />
        )}
        <div className={failed || !scale ? 'hidden' : 'flex min-w-full w-max min-h-full items-center justify-center'}>
          <img
            ref={imageRef}
            alt={item.name}
            onLoad={handleLoad}
            onError={() => setFailed(true)}
            draggable={false}
            className="block max-w-none shrink-0 rounded-sm"
            style={dimensions && scale ? {
              width: dimensions.width * scale,
              height: dimensions.height * scale,
            } : undefined}
          />
        </div>
      </div>
    </>
  )
}
