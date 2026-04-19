import React from 'react';
import type { ResumeData, ResumeSettings, ColorTheme } from '@/types';
import { HeaderSection } from '../sections/HeaderSection';
import { SummarySection } from '../sections/SummarySection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { EducationSection } from '../sections/EducationSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { LanguagesSection } from '../sections/LanguagesSection';

export interface TemplateProps {
  data: ResumeData;
  settings: ResumeSettings;
  theme: ColorTheme;
  forExport?: boolean;
}

const sidebarTitleStyle = (theme: ColorTheme): React.CSSProperties => ({
  fontSize: '11px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'rgba(255,255,255,0.7)',
  borderBottom: '1px solid rgba(255,255,255,0.2)',
  paddingBottom: '4px',
  marginBottom: '8px',
});

const mainTitleStyle = (theme: ColorTheme): React.CSSProperties => ({
  fontSize: '13px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: theme.primary,
  borderBottom: `2px solid ${theme.primary}`,
  paddingBottom: '4px',
  marginBottom: '10px',
});

export function ModernTemplate({ data, settings, theme }: TemplateProps) {
  const orderedSections = [...data.sections].sort((a, b) => a.order - b.order);
  const visibleIds = new Set(orderedSections.filter((s) => s.visible).map((s) => s.id));

  const sidebarSections = ['personal', 'skills', 'languages', 'certifications'];
  const mainSections = ['summary', 'experience', 'education', 'projects'];

  const renderSidebarSection = (id: string) => {
    if (!visibleIds.has(id as never)) return null;
    switch (id) {
      case 'skills':
        return <SkillsSection key={id} skills={data.skills} theme={{ ...theme, text: '#FFFFFF', secondary: 'rgba(255,255,255,0.8)', muted: 'rgba(255,255,255,0.5)', accent: 'rgba(255,255,255,0.15)', primary: '#FFFFFF' }} sectionTitleStyle={sidebarTitleStyle(theme)} showBars />;
      case 'languages':
        return <LanguagesSection key={id} languages={data.languages} theme={{ ...theme, text: '#FFFFFF', muted: 'rgba(255,255,255,0.6)', accent: 'rgba(255,255,255,0.2)', primary: '#FFFFFF' }} sectionTitleStyle={sidebarTitleStyle(theme)} compact />;
      case 'certifications':
        return <CertificationsSection key={id} certifications={data.certifications} theme={{ ...theme, text: '#FFFFFF', secondary: 'rgba(255,255,255,0.8)', muted: 'rgba(255,255,255,0.5)' }} sectionTitleStyle={sidebarTitleStyle(theme)} />;
      default:
        return null;
    }
  };

  const renderMainSection = (id: string) => {
    if (!visibleIds.has(id as never)) return null;
    switch (id) {
      case 'summary':
        return <SummarySection key={id} summary={data.summary} theme={theme} sectionTitleStyle={mainTitleStyle(theme)} />;
      case 'experience':
        return <ExperienceSection key={id} experience={data.experience} theme={theme} sectionTitleStyle={mainTitleStyle(theme)} />;
      case 'education':
        return <EducationSection key={id} education={data.education} theme={theme} sectionTitleStyle={mainTitleStyle(theme)} />;
      case 'projects':
        return <ProjectsSection key={id} projects={data.projects} theme={theme} sectionTitleStyle={mainTitleStyle(theme)} />;
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        width: '794px',
        minHeight: '1123px',
        backgroundColor: theme.background,
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        boxSizing: 'border-box',
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: '240px',
          flexShrink: 0,
          backgroundColor: theme.primary,
          padding: '32px 20px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {visibleIds.has('personal') && (
          <HeaderSection personal={data.personal} theme={theme} showIcons={settings.showIcons} layout="sidebar" />
        )}
        {orderedSections
          .filter((s) => sidebarSections.includes(s.id) && s.id !== 'personal')
          .map((s) => renderSidebarSection(s.id))}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: '32px 28px', overflow: 'hidden' }}>
        {orderedSections
          .filter((s) => mainSections.includes(s.id))
          .map((s) => renderMainSection(s.id))}
      </div>
    </div>
  );
}
