import { useEffect, useRef, useState } from "react";

export function usePreviewWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    let frameId = 0;

    const observer = new ResizeObserver(([entry]) => {
      const nextWidth = Math.max(0, Math.floor(entry.contentRect.width));

      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        setWidth((previousWidth) => {
          // Bỏ qua sai lệch kích thước không đáng kể.
          if (
            previousWidth > 0 &&
            nextWidth > 0 &&
            Math.abs(previousWidth - nextWidth) <= 1
          ) {
            return previousWidth;
          }

          return nextWidth;
        });
      });
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, []);

  return { ref, width };
}
