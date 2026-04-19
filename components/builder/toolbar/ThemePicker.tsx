'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useResumeStore } from '@/store/resumeStore';
import { useUIStore } from '@/store/uiStore';
import { COLOR_THEMES } from '@/lib/templates/themeConfig';
import { cn } from '@/lib/utils';

const GROUPS = [
  { label: 'Professional', ids: ['ocean-blue', 'slate', 'charcoal'] },
  { label: 'Bold', ids: ['crimson', 'forest', 'violet'] },
  { label: 'Minimal', ids: ['warm-white', 'cool-gray', 'ink-black'] },
  { label: 'Creative', ids: ['coral', 'teal', 'amber'] },
];

export function ThemePicker() {
  const { themePickerOpen, setThemePickerOpen } = useUIStore();
  const { settings, updateSettings } = useResumeStore();

  return (
    <Dialog open={themePickerOpen} onOpenChange={setThemePickerOpen}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Color Theme</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {GROUPS.map((group) => (
            <div key={group.label}>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{group.label}</p>
              <div className="flex gap-3">
                {group.ids.map((id) => {
                  const theme = COLOR_THEMES.find((t) => t.id === id)!;
                  const active = settings.themeId === id;
                  return (
                    <button
                      key={id}
                      onClick={() => { updateSettings({ themeId: id }); setThemePickerOpen(false); }}
                      className={cn(
                        'flex flex-col items-center gap-1.5 group',
                      )}
                    >
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full transition-all border-2',
                          active ? 'scale-110 border-slate-900 shadow-lg' : 'border-transparent hover:scale-105 hover:border-slate-300'
                        )}
                        style={{ backgroundColor: theme.primary }}
                      >
                        {active && (
                          <div className="w-full h-full rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-white" />
                          </div>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-600">{theme.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
