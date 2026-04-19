'use client';

import { useState, KeyboardEvent } from 'react';
import { X, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useResumeStore } from '@/store/resumeStore';
import type { Skill } from '@/types';

const LEVELS: Skill['level'][] = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
const LEVEL_COLORS: Record<Skill['level'], string> = {
  Beginner: 'bg-slate-100 text-slate-600',
  Intermediate: 'bg-blue-50 text-blue-700',
  Advanced: 'bg-violet-50 text-violet-700',
  Expert: 'bg-orange-50 text-orange-700',
};

export function SkillsForm() {
  const { data, addSkill, updateSkill, removeSkill } = useResumeStore();
  const [input, setInput] = useState('');
  const [category, setCategory] = useState('Frontend');

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    addSkill(trimmed, category);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') { e.preventDefault(); handleAdd(); }
  };

  const categories = Array.from(new Set(data.skills.map((s) => s.category))).filter(Boolean);

  return (
    <div className="p-4 space-y-4">
      {/* Add new skill */}
      <div className="space-y-2">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Skill name (press Enter)"
            className="h-8 text-sm flex-1"
          />
          <Select value={category} onValueChange={(v) => v && setCategory(v)}>
            <SelectTrigger className="h-8 w-32 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {['Frontend', 'Backend', 'Database', 'Cloud', 'DevOps', 'Tools', 'Other'].map((c) => (
                <SelectItem key={c} value={c} className="text-xs">{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button size="sm" className="h-8 px-3" onClick={handleAdd}>
            <Plus className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Skills by category */}
      {categories.length > 0 ? (
        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat}>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{cat}</p>
              <div className="flex flex-wrap gap-2">
                {data.skills.filter((s) => s.category === cat).map((skill) => (
                  <div
                    key={skill.id}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer group ${LEVEL_COLORS[skill.level]}`}
                    onClick={() => {
                      const levels = LEVELS;
                      const next = levels[(levels.indexOf(skill.level) + 1) % levels.length];
                      updateSkill(skill.id, { level: next });
                    }}
                    title="Click to change level"
                  >
                    {skill.name}
                    <span className="opacity-60">· {skill.level.slice(0, 3)}</span>
                    <button
                      className="ml-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => { e.stopPropagation(); removeSkill(skill.id); }}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-slate-400 text-center py-4">Type a skill and press Enter to add</p>
      )}
      <p className="text-xs text-slate-400">Click any skill to cycle through proficiency levels</p>
    </div>
  );
}
