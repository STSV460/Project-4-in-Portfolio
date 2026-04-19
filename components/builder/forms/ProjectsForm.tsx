'use client';

import { useState, KeyboardEvent } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useResumeStore } from '@/store/resumeStore';

export function ProjectsForm() {
  const { data, addProject, updateProject, removeProject } = useResumeStore();
  const [expanded, setExpanded] = useState<string | null>(data.projects[0]?.id ?? null);
  const [techInput, setTechInput] = useState<Record<string, string>>({});

  const addTech = (id: string) => {
    const val = (techInput[id] ?? '').trim();
    if (!val) return;
    const proj = data.projects.find((p) => p.id === id);
    if (proj) updateProject(id, { technologies: [...proj.technologies, val] });
    setTechInput((t) => ({ ...t, [id]: '' }));
  };

  return (
    <div className="p-4 space-y-3">
      <Button onClick={addProject} size="sm" variant="outline" className="w-full gap-2 text-xs">
        <Plus className="h-3.5 w-3.5" /> Add Project
      </Button>

      {data.projects.map((proj) => (
        <div key={proj.id} className="border border-slate-200 rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-between px-3 py-2.5 cursor-pointer hover:bg-slate-50 bg-white"
            onClick={() => setExpanded(expanded === proj.id ? null : proj.id)}
          >
            <p className="text-sm font-medium text-slate-800 truncate">{proj.name || 'New Project'}</p>
            <div className="flex items-center gap-1 ml-2 shrink-0">
              <Button variant="ghost" size="icon" className="h-6 w-6 text-red-400" onClick={(e) => { e.stopPropagation(); removeProject(proj.id); }}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
              {expanded === proj.id ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
            </div>
          </div>

          {expanded === proj.id && (
            <div className="px-3 pb-3 space-y-2 border-t border-slate-100 pt-3 bg-slate-50/40">
              <div>
                <Label className="text-xs text-slate-600 mb-1 block">Project Name</Label>
                <Input className="h-8 text-sm" value={proj.name} onChange={(e) => updateProject(proj.id, { name: e.target.value })} placeholder="My Project" />
              </div>
              <div>
                <Label className="text-xs text-slate-600 mb-1 block">Description</Label>
                <Textarea className="text-sm min-h-[70px] resize-y" value={proj.description} onChange={(e) => updateProject(proj.id, { description: e.target.value })} placeholder="What it does, why you built it..." />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">Live URL</Label>
                  <Input className="h-8 text-sm" value={proj.url} onChange={(e) => updateProject(proj.id, { url: e.target.value })} placeholder="project.com" />
                </div>
                <div>
                  <Label className="text-xs text-slate-600 mb-1 block">GitHub</Label>
                  <Input className="h-8 text-sm" value={proj.github} onChange={(e) => updateProject(proj.id, { github: e.target.value })} placeholder="github.com/..." />
                </div>
              </div>
              <div>
                <Label className="text-xs text-slate-600 mb-1 block">Technologies</Label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {proj.technologies.map((tech, i) => (
                    <span key={i} className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                      {tech}
                      <button onClick={() => updateProject(proj.id, { technologies: proj.technologies.filter((_, j) => j !== i) })}>
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    className="h-7 text-xs"
                    value={techInput[proj.id] ?? ''}
                    onChange={(e) => setTechInput((t) => ({ ...t, [proj.id]: e.target.value }))}
                    onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') { e.preventDefault(); addTech(proj.id); } }}
                    placeholder="Add tech (Enter)"
                  />
                  <Button size="sm" className="h-7 px-2" onClick={() => addTech(proj.id)}><Plus className="h-3 w-3" /></Button>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
