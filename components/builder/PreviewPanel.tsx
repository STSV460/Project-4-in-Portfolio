'use client';

import { ResumePreview } from '@/components/preview/ResumePreview';
import { usePreviewScale } from '@/hooks/usePreviewScale';
import { useResumeStore } from '@/store/resumeStore';

interface Props {
  exportRef: React.RefObject<HTMLDivElement | null>;
}

export function PreviewPanel({ exportRef }: Props) {
  const settings = useResumeStore((s) => s.settings);
  const { containerRef, scale, pageWidth } = usePreviewScale(settings.pageSize);
  const pageHeight = settings.pageSize === 'A4' ? 1123 : 1056;

  return (
    <div className="flex-1 bg-slate-100 overflow-auto flex flex-col">
      {/* Label bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-200/60 border-b border-slate-300/50 text-xs text-slate-500 shrink-0">
        <span>{settings.pageSize} Preview · {Math.round(scale * 100)}%</span>
        <span className="text-slate-400">Auto-saved to browser</span>
      </div>

      {/* Canvas area */}
      <div className="flex-1 overflow-auto p-6">
        <div
          ref={containerRef}
          style={{
            width: '100%',
            height: `${Math.round(pageHeight * scale)}px`,
            position: 'relative',
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)' }}>
            <ResumePreview scale={scale} />
          </div>
        </div>
      </div>

      {/* Hidden off-screen export element */}
      <div
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          opacity: 0,
          pointerEvents: 'none',
          zIndex: -1,
        }}
      >
        <ResumePreview ref={exportRef} forExport />
      </div>
    </div>
  );
}
