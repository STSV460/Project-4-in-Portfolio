'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useResumeStore } from '@/store/resumeStore';
import { useUIStore } from '@/store/uiStore';
import { TEMPLATES } from '@/lib/templates/templateConfig';
import { cn } from '@/lib/utils';
import type { TemplateId } from '@/types';

const TEMPLATE_PREVIEWS: Record<TemplateId, { bg: string; accent: string; layout: 'two-col' | 'single' | 'creative' }> = {
  modern: { bg: '#F0F4FF', accent: '#2563EB', layout: 'two-col' },
  classic: { bg: '#FFFBF5', accent: '#1E293B', layout: 'single' },
  creative: { bg: '#F0FFF4', accent: '#16A34A', layout: 'creative' },
};

function TemplateThumb({ id, active }: { id: TemplateId; active: boolean }) {
  const preview = TEMPLATE_PREVIEWS[id];

  return (
    <div
      style={{ backgroundColor: preview.bg }}
      className={cn(
        'relative rounded-lg overflow-hidden border-2 transition-all cursor-pointer aspect-[794/1123] w-full',
        active ? 'border-blue-600 shadow-lg shadow-blue-100' : 'border-transparent hover:border-slate-300'
      )}
    >
      {/* Fake resume preview */}
      {preview.layout === 'two-col' && (
        <div className="flex h-full">
          <div className="w-[30%] h-full" style={{ backgroundColor: preview.accent }} />
          <div className="flex-1 p-3 flex flex-col gap-2">
            <div className="h-3 w-3/4 rounded" style={{ backgroundColor: preview.accent, opacity: 0.7 }} />
            <div className="h-2 w-1/2 rounded bg-gray-200" />
            <div className="mt-2 space-y-1">
              {[1,2,3,4].map(i => <div key={i} className="h-1.5 rounded bg-gray-200" style={{ width: `${70+i*5}%` }} />)}
            </div>
          </div>
        </div>
      )}
      {preview.layout === 'single' && (
        <div className="p-3 flex flex-col gap-2">
          <div className="text-center mb-2">
            <div className="h-3 w-1/2 rounded mx-auto mb-1" style={{ backgroundColor: preview.accent }} />
            <div className="h-1.5 w-1/3 rounded mx-auto bg-gray-200" />
          </div>
          <div className="border-b border-gray-300 mb-2" />
          {[1,2,3,5].map(i => (
            <div key={i} className="space-y-1 mb-2">
              <div className="h-2 w-1/3 rounded" style={{ backgroundColor: preview.accent, opacity: 0.7 }} />
              {[0,1].map(j => <div key={j} className="h-1.5 rounded bg-gray-200" style={{ width: `${60+j*15}%` }} />)}
            </div>
          ))}
        </div>
      )}
      {preview.layout === 'creative' && (
        <div className="flex flex-col h-full">
          <div className="p-3" style={{ backgroundColor: preview.accent }}>
            <div className="h-3 w-1/2 rounded bg-white opacity-80 mb-1" />
            <div className="h-1.5 w-1/3 rounded bg-white opacity-50" />
          </div>
          <div className="flex flex-1">
            <div className="w-[28%] p-2" style={{ backgroundColor: preview.accent, opacity: 0.7 }}>
              {[1,2,3].map(i => <div key={i} className="h-1.5 rounded bg-white opacity-40 mb-1.5" />)}
            </div>
            <div className="flex-1 p-2 border-l-2" style={{ borderColor: preview.accent }}>
              {[1,2,3,4].map(i => <div key={i} className="h-1.5 rounded bg-gray-200 mb-1.5" style={{ width: `${50+i*10}%` }} />)}
            </div>
          </div>
        </div>
      )}
      {active && (
        <div className="absolute inset-0 border-2 border-blue-600 rounded-lg pointer-events-none" />
      )}
    </div>
  );
}

export function TemplatePicker() {
  const { templatePickerOpen, setTemplatePickerOpen } = useUIStore();
  const { settings, updateSettings } = useResumeStore();

  return (
    <Dialog open={templatePickerOpen} onOpenChange={setTemplatePickerOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Choose Template</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-3 gap-6 pt-2">
          {TEMPLATES.map((t) => (
            <div key={t.id} onClick={() => { updateSettings({ templateId: t.id }); setTemplatePickerOpen(false); }} className="cursor-pointer group">
              <TemplateThumb id={t.id} active={settings.templateId === t.id} />
              <div className="mt-2 text-center">
                <p className="text-sm font-semibold text-slate-800">{t.name}</p>
                <p className="text-xs text-slate-500">{t.description}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 text-center mt-2">
          Classic template recommended for ATS-parsed job applications
        </p>
      </DialogContent>
    </Dialog>
  );
}
