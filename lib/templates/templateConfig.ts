import type { TemplateConfig } from '@/types';

export const TEMPLATES: TemplateConfig[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean two-column layout perfect for tech roles',
    supportsPhoto: true,
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional single-column — maximally ATS-safe',
    supportsPhoto: false,
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold header with accent colors — stand out',
    supportsPhoto: true,
  },
];
