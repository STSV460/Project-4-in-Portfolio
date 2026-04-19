'use client';

import { useState, KeyboardEvent } from 'react';
import { Plus, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useResumeStore } from '@/store/resumeStore';
import type { Language } from '@/types';

const PROFICIENCY_LEVELS: Language['proficiency'][] = [
  'Elementary',
  'Limited Working',
  'Professional Working',
  'Full Professional',
  'Native',
];

export function LanguagesForm() {
  const { data, addLanguage, updateLanguage, removeLanguage } = useResumeStore();
  const [input, setInput] = useState('');

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    addLanguage(trimmed);
    setInput('');
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') { e.preventDefault(); handleAdd(); } }}
          placeholder="Language name (press Enter)"
          className="h-8 text-sm flex-1"
        />
        <Button size="sm" className="h-8 px-3" onClick={handleAdd}>
          <Plus className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="space-y-2">
        {data.languages.map((lang) => (
          <div key={lang.id} className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-100">
            <span className="text-sm font-medium text-slate-800 flex-1">{lang.name}</span>
            <Select
              value={lang.proficiency}
              onValueChange={(v) => updateLanguage(lang.id, { proficiency: v as Language['proficiency'] })}
            >
              <SelectTrigger className="h-7 w-44 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PROFICIENCY_LEVELS.map((level) => (
                  <SelectItem key={level} value={level} className="text-xs">{level}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-red-400 hover:text-red-600" onClick={() => removeLanguage(lang.id)}>
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>

      {data.languages.length === 0 && (
        <p className="text-xs text-slate-400 text-center py-4">Type a language and press Enter</p>
      )}
    </div>
  );
}
