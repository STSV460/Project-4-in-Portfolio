'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ResumeData,
  ResumeSettings,
  PersonalInfo,
  WorkExperience,
  Education,
  Skill,
  Project,
  Certification,
  Language,
  SectionId,
} from '@/types';
import { generateId } from '@/lib/utils';

const DEFAULT_SECTIONS = [
  { id: 'personal' as SectionId, label: 'Personal Info', visible: true, order: 0 },
  { id: 'summary' as SectionId, label: 'Summary', visible: true, order: 1 },
  { id: 'experience' as SectionId, label: 'Experience', visible: true, order: 2 },
  { id: 'education' as SectionId, label: 'Education', visible: true, order: 3 },
  { id: 'skills' as SectionId, label: 'Skills', visible: true, order: 4 },
  { id: 'projects' as SectionId, label: 'Projects', visible: true, order: 5 },
  { id: 'certifications' as SectionId, label: 'Certifications', visible: true, order: 6 },
  { id: 'languages' as SectionId, label: 'Languages', visible: true, order: 7 },
];

const DEFAULT_PERSONAL: PersonalInfo = {
  firstName: 'Alex',
  lastName: 'Johnson',
  jobTitle: 'Full Stack Developer',
  email: 'alex.johnson@email.com',
  phone: '+1 (555) 000-0000',
  location: 'San Francisco, CA',
  website: 'alexjohnson.dev',
  linkedin: 'linkedin.com/in/alexjohnson',
  github: 'github.com/alexjohnson',
  photo: null,
};

const DEFAULT_DATA: ResumeData = {
  id: generateId(),
  meta: { title: 'My Resume', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  sections: DEFAULT_SECTIONS,
  personal: DEFAULT_PERSONAL,
  summary:
    'Passionate Full Stack Developer with 5+ years of experience building scalable web applications. Proficient in React, Node.js, and cloud technologies. Committed to writing clean, maintainable code and delivering exceptional user experiences.',
  experience: [
    {
      id: generateId(),
      company: 'Tech Corp',
      position: 'Senior Frontend Developer',
      location: 'San Francisco, CA',
      startDate: '2022-01',
      endDate: '',
      current: true,
      description:
        '• Led development of a React-based dashboard used by 50,000+ users\n• Reduced page load time by 40% through code splitting and lazy loading\n• Mentored 3 junior developers and conducted code reviews\n• Collaborated with design and product teams to ship 10+ features',
    },
    {
      id: generateId(),
      company: 'StartupXYZ',
      position: 'Frontend Developer',
      location: 'Remote',
      startDate: '2020-03',
      endDate: '2021-12',
      current: false,
      description:
        '• Built and maintained multiple client-facing web applications with React\n• Integrated RESTful APIs and GraphQL endpoints\n• Improved test coverage from 20% to 80% using Jest and React Testing Library',
    },
  ],
  education: [
    {
      id: generateId(),
      institution: 'University of California',
      degree: "Bachelor's",
      field: 'Computer Science',
      location: 'Berkeley, CA',
      startDate: '2016-09',
      endDate: '2020-05',
      current: false,
      gpa: '3.8',
      description: '',
    },
  ],
  skills: [
    { id: generateId(), name: 'React', level: 'Expert', category: 'Frontend' },
    { id: generateId(), name: 'TypeScript', level: 'Expert', category: 'Frontend' },
    { id: generateId(), name: 'Next.js', level: 'Advanced', category: 'Frontend' },
    { id: generateId(), name: 'Node.js', level: 'Advanced', category: 'Backend' },
    { id: generateId(), name: 'PostgreSQL', level: 'Intermediate', category: 'Database' },
    { id: generateId(), name: 'Docker', level: 'Intermediate', category: 'DevOps' },
    { id: generateId(), name: 'AWS', level: 'Intermediate', category: 'Cloud' },
    { id: generateId(), name: 'Git', level: 'Expert', category: 'Tools' },
  ],
  projects: [
    {
      id: generateId(),
      name: 'Resume Builder',
      description: 'A feature-rich resume builder with real-time preview, multiple templates, and PDF export.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand'],
      url: 'resumebuilder.dev',
      github: 'github.com/alexjohnson/resume-builder',
      startDate: '2024-01',
      endDate: '2024-03',
    },
  ],
  certifications: [
    {
      id: generateId(),
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023-06',
      expiryDate: '2026-06',
      credentialId: 'AWS-123456',
      url: 'aws.amazon.com/certification',
    },
  ],
  languages: [
    { id: generateId(), name: 'English', proficiency: 'Native' },
    { id: generateId(), name: 'Spanish', proficiency: 'Professional Working' },
  ],
};

const DEFAULT_SETTINGS: ResumeSettings = {
  templateId: 'modern',
  themeId: 'ocean-blue',
  pageSize: 'A4',
  fontSize: 'md',
  showIcons: true,
};

interface ResumeStore {
  data: ResumeData;
  settings: ResumeSettings;
  history: ResumeData[];
  historyIndex: number;

  updatePersonal: (partial: Partial<PersonalInfo>) => void;
  updateSummary: (text: string) => void;

  addExperience: () => void;
  updateExperience: (id: string, partial: Partial<WorkExperience>) => void;
  removeExperience: (id: string) => void;
  reorderExperiences: (ids: string[]) => void;

  addEducation: () => void;
  updateEducation: (id: string, partial: Partial<Education>) => void;
  removeEducation: (id: string) => void;

  addSkill: (name: string, category?: string) => void;
  updateSkill: (id: string, partial: Partial<Skill>) => void;
  removeSkill: (id: string) => void;

  addProject: () => void;
  updateProject: (id: string, partial: Partial<Project>) => void;
  removeProject: (id: string) => void;

  addCertification: () => void;
  updateCertification: (id: string, partial: Partial<Certification>) => void;
  removeCertification: (id: string) => void;

  addLanguage: (name: string) => void;
  updateLanguage: (id: string, partial: Partial<Language>) => void;
  removeLanguage: (id: string) => void;

  reorderSections: (orderedIds: SectionId[]) => void;
  toggleSectionVisibility: (id: SectionId) => void;

  updateSettings: (partial: Partial<ResumeSettings>) => void;

  undo: () => void;
  redo: () => void;
  resetToBlank: () => void;
}

const snapshot = (data: ResumeData): ResumeData => JSON.parse(JSON.stringify(data));

const pushHistory = (history: ResumeData[], historyIndex: number, data: ResumeData) => {
  const trimmed = history.slice(0, historyIndex + 1);
  const newHistory = [...trimmed, snapshot(data)].slice(-20);
  return { history: newHistory, historyIndex: newHistory.length - 1 };
};

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set, get) => ({
      data: DEFAULT_DATA,
      settings: DEFAULT_SETTINGS,
      history: [snapshot(DEFAULT_DATA)],
      historyIndex: 0,

      updatePersonal: (partial) =>
        set((s) => {
          const newData = { ...s.data, personal: { ...s.data.personal, ...partial } };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      updateSummary: (text) =>
        set((s) => {
          const newData = { ...s.data, summary: text };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      addExperience: () =>
        set((s) => {
          const newItem: WorkExperience = {
            id: generateId(),
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
          };
          const newData = { ...s.data, experience: [newItem, ...s.data.experience] };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      updateExperience: (id, partial) =>
        set((s) => {
          const newData = {
            ...s.data,
            experience: s.data.experience.map((e) => (e.id === id ? { ...e, ...partial } : e)),
          };
          return { data: newData };
        }),

      removeExperience: (id) =>
        set((s) => {
          const newData = { ...s.data, experience: s.data.experience.filter((e) => e.id !== id) };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      reorderExperiences: (ids) =>
        set((s) => {
          const map = new Map(s.data.experience.map((e) => [e.id, e]));
          const newData = { ...s.data, experience: ids.map((id) => map.get(id)!).filter(Boolean) };
          return { data: newData };
        }),

      addEducation: () =>
        set((s) => {
          const newItem: Education = {
            id: generateId(),
            institution: '',
            degree: '',
            field: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            gpa: '',
            description: '',
          };
          const newData = { ...s.data, education: [newItem, ...s.data.education] };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      updateEducation: (id, partial) =>
        set((s) => {
          const newData = {
            ...s.data,
            education: s.data.education.map((e) => (e.id === id ? { ...e, ...partial } : e)),
          };
          return { data: newData };
        }),

      removeEducation: (id) =>
        set((s) => {
          const newData = { ...s.data, education: s.data.education.filter((e) => e.id !== id) };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      addSkill: (name, category = 'General') =>
        set((s) => {
          const newItem: Skill = { id: generateId(), name, level: 'Intermediate', category };
          const newData = { ...s.data, skills: [...s.data.skills, newItem] };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      updateSkill: (id, partial) =>
        set((s) => {
          const newData = {
            ...s.data,
            skills: s.data.skills.map((sk) => (sk.id === id ? { ...sk, ...partial } : sk)),
          };
          return { data: newData };
        }),

      removeSkill: (id) =>
        set((s) => {
          const newData = { ...s.data, skills: s.data.skills.filter((sk) => sk.id !== id) };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      addProject: () =>
        set((s) => {
          const newItem: Project = {
            id: generateId(),
            name: '',
            description: '',
            technologies: [],
            url: '',
            github: '',
            startDate: '',
            endDate: '',
          };
          const newData = { ...s.data, projects: [newItem, ...s.data.projects] };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      updateProject: (id, partial) =>
        set((s) => {
          const newData = {
            ...s.data,
            projects: s.data.projects.map((p) => (p.id === id ? { ...p, ...partial } : p)),
          };
          return { data: newData };
        }),

      removeProject: (id) =>
        set((s) => {
          const newData = { ...s.data, projects: s.data.projects.filter((p) => p.id !== id) };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      addCertification: () =>
        set((s) => {
          const newItem: Certification = {
            id: generateId(),
            name: '',
            issuer: '',
            date: '',
            expiryDate: '',
            credentialId: '',
            url: '',
          };
          const newData = { ...s.data, certifications: [newItem, ...s.data.certifications] };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      updateCertification: (id, partial) =>
        set((s) => {
          const newData = {
            ...s.data,
            certifications: s.data.certifications.map((c) => (c.id === id ? { ...c, ...partial } : c)),
          };
          return { data: newData };
        }),

      removeCertification: (id) =>
        set((s) => {
          const newData = {
            ...s.data,
            certifications: s.data.certifications.filter((c) => c.id !== id),
          };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      addLanguage: (name) =>
        set((s) => {
          const newItem: Language = { id: generateId(), name, proficiency: 'Professional Working' };
          const newData = { ...s.data, languages: [...s.data.languages, newItem] };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      updateLanguage: (id, partial) =>
        set((s) => {
          const newData = {
            ...s.data,
            languages: s.data.languages.map((l) => (l.id === id ? { ...l, ...partial } : l)),
          };
          return { data: newData };
        }),

      removeLanguage: (id) =>
        set((s) => {
          const newData = { ...s.data, languages: s.data.languages.filter((l) => l.id !== id) };
          return { data: newData, ...pushHistory(s.history, s.historyIndex, s.data) };
        }),

      reorderSections: (orderedIds) =>
        set((s) => {
          const newSections = orderedIds.map((id, order) => {
            const existing = s.data.sections.find((sec) => sec.id === id);
            return existing ? { ...existing, order } : null;
          }).filter(Boolean) as typeof s.data.sections;
          return { data: { ...s.data, sections: newSections } };
        }),

      toggleSectionVisibility: (id) =>
        set((s) => {
          const newSections = s.data.sections.map((sec) =>
            sec.id === id ? { ...sec, visible: !sec.visible } : sec
          );
          return { data: { ...s.data, sections: newSections } };
        }),

      updateSettings: (partial) =>
        set((s) => ({ settings: { ...s.settings, ...partial } })),

      undo: () =>
        set((s) => {
          if (s.historyIndex <= 0) return s;
          const newIndex = s.historyIndex - 1;
          return { data: snapshot(s.history[newIndex]), historyIndex: newIndex };
        }),

      redo: () =>
        set((s) => {
          if (s.historyIndex >= s.history.length - 1) return s;
          const newIndex = s.historyIndex + 1;
          return { data: snapshot(s.history[newIndex]), historyIndex: newIndex };
        }),

      resetToBlank: () =>
        set(() => ({
          data: { ...DEFAULT_DATA, id: generateId() },
          settings: DEFAULT_SETTINGS,
          history: [snapshot(DEFAULT_DATA)],
          historyIndex: 0,
        })),
    }),
    {
      name: 'resume-builder-data',
      partialize: (s) => ({ data: s.data, settings: s.settings }),
    }
  )
);
