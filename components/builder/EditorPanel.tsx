'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUIStore } from '@/store/uiStore';
import { SectionList } from './SectionList';
import { PersonalInfoForm } from './forms/PersonalInfoForm';
import { SummaryForm } from './forms/SummaryForm';
import { ExperienceForm } from './forms/ExperienceForm';
import { EducationForm } from './forms/EducationForm';
import { SkillsForm } from './forms/SkillsForm';
import { ProjectsForm } from './forms/ProjectsForm';
import { CertificationsForm } from './forms/CertificationsForm';
import { LanguagesForm } from './forms/LanguagesForm';
import type { SectionId } from '@/types';

const FORM_MAP: Record<SectionId, React.ComponentType> = {
  personal: PersonalInfoForm,
  summary: SummaryForm,
  experience: ExperienceForm,
  education: EducationForm,
  skills: SkillsForm,
  projects: ProjectsForm,
  certifications: CertificationsForm,
  languages: LanguagesForm,
};

const SECTION_LABELS: Record<SectionId, string> = {
  personal: 'Personal Info',
  summary: 'Summary',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
  languages: 'Languages',
};

export function EditorPanel() {
  const { activeSectionId } = useUIStore();

  const ActiveForm = activeSectionId ? FORM_MAP[activeSectionId] : null;

  return (
    <div className="flex h-full overflow-hidden border-r border-slate-200 bg-white" style={{ width: '360px', flexShrink: 0 }}>
      {/* Section list column */}
      <div className="w-44 border-r border-slate-100 flex flex-col overflow-hidden">
        <div className="p-3 pb-2 border-b border-slate-100">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Sections</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Drag to reorder</p>
        </div>
        <ScrollArea className="flex-1">
          <div className="py-2">
            <SectionList />
          </div>
        </ScrollArea>
      </div>

      {/* Form column */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-800">
            {activeSectionId ? SECTION_LABELS[activeSectionId] : 'Select a section'}
          </p>
        </div>
        <ScrollArea className="flex-1">
          {ActiveForm ? <ActiveForm /> : (
            <div className="flex items-center justify-center h-32 text-xs text-slate-400">
              Select a section to edit
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}
