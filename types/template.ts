export type TemplateId = 'modern' | 'classic' | 'creative';

export type PageSize = 'A4' | 'Letter';

export interface ColorTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  muted: string;
}

export interface TemplateConfig {
  id: TemplateId;
  name: string;
  description: string;
  supportsPhoto: boolean;
}

export interface ResumeSettings {
  templateId: TemplateId;
  themeId: string;
  pageSize: PageSize;
  fontSize: 'sm' | 'md' | 'lg';
  showIcons: boolean;
}
