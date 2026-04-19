'use client';

import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useResumeStore } from '@/store/resumeStore';

export function EducationForm() {
  const { data, addEducation, updateEducation, removeEducation } = useResumeStore();
  const [expanded, setExpanded] = useState<string | null>(data.education[0]?.id ?? null);

  return (
    <div className="p-4 space-y-3">
      <Button onClick={addEducation} size="sm" variant="outline" className="w-full gap-2 text-xs">
        <Plus className="h-3.5 w-3.5" /> Add Education
      </Button>

      {data.education.map((edu) => (
        <div key={edu.id} className="border border-slate-200 rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-between px-3 py-2.5 cursor-pointer hover:bg-slate-50 bg-white"
            onClick={() => setExpanded(expanded === edu.id ? null : edu.id)}
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">{edu.institution || 'New Institution'}</p>
              <p className="text-xs text-slate-500 truncate">{[edu.degree, edu.field].filter(Boolean).join(' in ') || 'Degree'}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0 ml-2">
              <Button variant="ghost" size="icon" className="h-6 w-6 text-red-400 hover:text-red-600" onClick={(e) => { e.stopPropagation(); removeEducation(edu.id); }}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
              {expanded === edu.id ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
            </div>
          </div>

          {expanded === edu.id && (
            <div className="px-3 pb-3 space-y-2 border-t border-slate-100 pt-3 bg-slate-50/40">
              <div className="grid grid-cols-2 gap-2">
                <div className="col-span-2">
                  <Label className="text-xs text-slate-600 mb-1 block">Institution</Label>
                  <Input className="h-8 text-sm" value={edu.institution} onChange={(e) => updateEducation(edu.id, { institution: e.target.value })} placeholder="University Name" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Degree</Label>
                  <Input className="h-8 text-sm" value={edu.degree} onChange={(e) => updateEducation(edu.id, { degree: e.target.value })} placeholder="Bachelor's" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Field of Study</Label>
                  <Input className="h-8 text-sm" value={edu.field} onChange={(e) => updateEducation(edu.id, { field: e.target.value })} placeholder="Computer Science" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Location</Label>
                  <Input className="h-8 text-sm" value={edu.location} onChange={(e) => updateEducation(edu.id, { location: e.target.value })} placeholder="City, State" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">GPA (optional)</Label>
                  <Input className="h-8 text-sm" value={edu.gpa} onChange={(e) => updateEducation(edu.id, { gpa: e.target.value })} placeholder="3.8" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Start Date</Label>
                  <Input type="month" className="h-8 text-sm" value={edu.startDate} onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })} />
                </div>
                {!edu.current && (
                  <div>
                    <Label className="text-xs text-slate-600 mb-1 block">End Date</Label>
                    <Input type="month" className="h-8 text-sm" value={edu.endDate} onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })} />
                  </div>
                )}
                <div className="flex items-center gap-2 col-span-2 pt-1">
                  <Switch checked={edu.current} onCheckedChange={(v) => updateEducation(edu.id, { current: v })} id={`edu-current-${edu.id}`} />
                  <Label htmlFor={`edu-current-${edu.id}`} className="text-xs text-slate-600 cursor-pointer">Currently studying here</Label>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
