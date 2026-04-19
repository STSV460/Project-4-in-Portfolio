'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useResumeStore } from '@/store/resumeStore';
import { cn } from '@/lib/utils';

export function ExperienceForm() {
  const { data, addExperience, updateExperience, removeExperience } = useResumeStore();
  const [expanded, setExpanded] = useState<string | null>(data.experience[0]?.id ?? null);

  return (
    <div className="p-4 space-y-3">
      <Button onClick={() => { addExperience(); }} size="sm" variant="outline" className="w-full gap-2 text-xs">
        <Plus className="h-3.5 w-3.5" /> Add Experience
      </Button>

      {data.experience.map((exp) => (
        <div key={exp.id} className="border border-slate-200 rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-between px-3 py-2.5 cursor-pointer hover:bg-slate-50 bg-white"
            onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">
                {exp.position || 'New Position'}
              </p>
              <p className="text-xs text-slate-500 truncate">{exp.company || 'Company'}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0 ml-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-red-400 hover:text-red-600 hover:bg-red-50"
                onClick={(e) => { e.stopPropagation(); removeExperience(exp.id); }}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
              {expanded === exp.id ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
            </div>
          </div>

          {expanded === exp.id && (
            <div className="px-3 pb-3 space-y-3 border-t border-slate-100 pt-3 bg-slate-50/40">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Position</Label>
                  <Input className="h-8 text-sm" value={exp.position} onChange={(e) => updateExperience(exp.id, { position: e.target.value })} placeholder="Senior Developer" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Company</Label>
                  <Input className="h-8 text-sm" value={exp.company} onChange={(e) => updateExperience(exp.id, { company: e.target.value })} placeholder="Tech Corp" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Location</Label>
                  <Input className="h-8 text-sm" value={exp.location} onChange={(e) => updateExperience(exp.id, { location: e.target.value })} placeholder="San Francisco, CA" />
                </div>
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <Label className="text-xs text-slate-600 mb-1 block">Start Date</Label>
                    <Input type="month" className="h-8 text-sm" value={exp.startDate} onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })} />
                  </div>
                </div>
                {!exp.current && (
                  <div>
                    <Label className="text-xs text-slate-600 mb-1 block">End Date</Label>
                    <Input type="month" className="h-8 text-sm" value={exp.endDate} onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })} />
                  </div>
                )}
                <div className="flex items-center gap-2 pt-1">
                  <Switch
                    checked={exp.current}
                    onCheckedChange={(v) => updateExperience(exp.id, { current: v, endDate: v ? '' : exp.endDate })}
                    id={`current-${exp.id}`}
                  />
                  <Label htmlFor={`current-${exp.id}`} className="text-xs text-slate-600 cursor-pointer">Currently working here</Label>
                </div>
              </div>
              <div>
                <Label className="text-xs text-slate-600 mb-1 block">Description (use • for bullet points)</Label>
                <Textarea
                  className="text-sm min-h-[90px] resize-y"
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                  placeholder="• Led development of...&#10;• Improved performance by..."
                />
              </div>
            </div>
          )}
        </div>
      ))}

      {data.experience.length === 0 && (
        <p className="text-xs text-slate-400 text-center py-4">No experience added yet</p>
      )}
    </div>
  );
}
