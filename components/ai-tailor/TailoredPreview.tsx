'use client';

import { useRef, useState } from 'react';
import { Download, Loader2, Eye, ArrowLeft } from 'lucide-react';
import { ResumePreview } from '@/components/preview/ResumePreview';
import { useResumeStore } from '@/store/resumeStore';
import { usePreviewScale } from '@/hooks/usePreviewScale';
import { exportToPDF } from '@/lib/pdf/exportPDF';
import type { ResumeData } from '@/types';

interface Props {
  tailoredData: ResumeData;
  onReset: () => void;
}

export function TailoredPreview({ tailoredData, onReset }: Props) {
  const settings = useResumeStore((s) => s.settings);
  const { containerRef, scale } = usePreviewScale(settings.pageSize);
  const exportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const pageHeight = settings.pageSize === 'A4' ? 1123 : 1056;

  const handleDownload = async () => {
    if (!exportRef.current) return;
    setIsExporting(true);
    try {
      await new Promise((r) => requestAnimationFrame(r));
      await new Promise((r) => requestAnimationFrame(r));
      await exportToPDF(exportRef.current, settings.pageSize, `tailored-resume-${Date.now()}.pdf`);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <div>
          <h3 className="text-base font-bold text-slate-900">Tailored Resume</h3>
          <p className="text-xs text-slate-500 mt-0.5">AI-optimised for your target role</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> New
          </button>
          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white shadow-md disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            {isExporting ? (
              <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Exporting...</>
            ) : (
              <><Download className="h-3.5 w-3.5" /> Download PDF</>
            )}
          </button>
        </div>
      </div>

      {/* Scaled preview */}
      <div className="flex-1 overflow-auto bg-slate-100 rounded-xl p-4">
        <div
          ref={containerRef}
          style={{ width: '100%', height: `${Math.round(pageHeight * scale)}px`, position: 'relative' }}
        >
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)' }}>
            <ResumePreview scale={scale} data={tailoredData} settings={settings} />
          </div>
        </div>
      </div>

      {/* Hidden export element */}
      <div style={{ position: 'fixed', left: '-9999px', top: 0, opacity: 0, pointerEvents: 'none', zIndex: -1 }}>
        <ResumePreview ref={exportRef} forExport data={tailoredData} settings={settings} />
      </div>
    </div>
  );
}
