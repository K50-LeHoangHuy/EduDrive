import { useEffect, useRef } from 'react'

// Dùng URL nội bộ cho thẻ img; không gửi dữ liệu ra ngoài.
export function useObjectUrl(file, mimeType) {
  const ref = useRef(null)

  useEffect(() => {
    const image = ref.current
    if (!image || !file) return

    const url = URL.createObjectURL(new Blob([file], { type: mimeType }))
    image.src = url

    return () => {
      image.removeAttribute('src')
      URL.revokeObjectURL(url)
    }
  }, [file, mimeType])

  return ref
}
