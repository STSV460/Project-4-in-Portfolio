'use client';

import { useRef } from 'react';
import { useUIStore } from '@/store/uiStore';
import type { PageSize } from '@/types';

export function useExport() {
  const exportRef = useRef<HTMLDivElement>(null);
  const { setExporting } = useUIStore();

  const exportPDF = async (pageSize: PageSize) => {
    if (!exportRef.current) return;
    setExporting(true);
    try {
      await new Promise((r) => requestAnimationFrame(r));
      await new Promise((r) => requestAnimationFrame(r));
      const { exportToPDF } = await import('@/lib/pdf/exportPDF');
      await exportToPDF(exportRef.current, pageSize, `resume-${Date.now()}.pdf`);
    } finally {
      setExporting(false);
    }
  };

  return { exportRef, exportPDF };
}
