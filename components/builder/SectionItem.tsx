'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Eye, EyeOff } from 'lucide-react';
import { useResumeStore } from '@/store/resumeStore';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/lib/utils';
import type { ResumeSection } from '@/types';

interface Props {
  section: ResumeSection;
}

export function SectionItem({ section }: Props) {
  const toggleSectionVisibility = useResumeStore((s) => s.toggleSectionVisibility);
  const { activeSectionId, setActiveSection } = useUIStore();
  const isActive = activeSectionId === section.id;

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section.id,
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        'flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-all select-none',
        isActive ? 'bg-blue-50 border border-blue-200' : 'hover:bg-slate-50 border border-transparent',
        isDragging ? 'opacity-50 shadow-xl' : '',
        !section.visible && 'opacity-40'
      )}
      onClick={() => setActiveSection(section.id)}
    >
      <button
        {...listeners}
        {...attributes}
        className="text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing p-0.5 touch-none"
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <span className={cn('flex-1 text-sm font-medium', isActive ? 'text-blue-700' : 'text-slate-700')}>
        {section.label}
      </span>

      <button
        className="text-slate-400 hover:text-slate-700 p-0.5 transition-colors"
        onClick={(e) => { e.stopPropagation(); toggleSectionVisibility(section.id); }}
      >
        {section.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
