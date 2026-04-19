'use client';

import { useEffect, useRef, useState } from 'react';

const A4_WIDTH = 794;
const LETTER_WIDTH = 816;

export function usePreviewScale(pageSize: 'A4' | 'Letter' = 'A4') {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const pageWidth = pageSize === 'A4' ? A4_WIDTH : LETTER_WIDTH;

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const containerWidth = entry.contentRect.width;
        if (containerWidth > 0) {
          setScale(Math.min(containerWidth / pageWidth, 1));
        }
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [pageWidth]);

  return { containerRef, scale, pageWidth };
}
