import React from 'react';
import type { TemplateProps } from './ModernTemplate';
import { SummarySection } from '../sections/SummarySection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { EducationSection } from '../sections/EducationSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { LanguagesSection } from '../sections/LanguagesSection';

const mainTitle = (theme: TemplateProps['theme']): React.CSSProperties => ({
  fontSize: '13px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: theme.primary,
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginBottom: '10px',
  paddingBottom: '4px',
  borderBottom: `2px solid ${theme.accent}`,
});

const accentTitle = (theme: TemplateProps['theme']): React.CSSProperties => ({
  fontSize: '11px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: '#FFFFFF',
  marginBottom: '10px',
  paddingBottom: '4px',
  borderBottom: '1px solid rgba(255,255,255,0.3)',
});

export function CreativeTemplate({ data, settings, theme }: TemplateProps) {
  const orderedSections = [...data.sections].sort((a, b) => a.order - b.order);
  const visibleIds = new Set(orderedSections.filter((s) => s.visible).map((s) => s.id));
  const { personal } = data;
  const fullName = `${personal.firstName} ${personal.lastName}`.trim();

  const contactItems = [
    personal.email && { label: personal.email, icon: '✉' },
    personal.phone && { label: personal.phone, icon: '☎' },
    personal.location && { label: personal.location, icon: '◎' },
    personal.website && { label: personal.website, icon: '◈' },
    personal.linkedin && { label: personal.linkedin, icon: '⬡' },
    personal.github && { label: personal.github, icon: '⬡' },
  ].filter(Boolean) as { label: string; icon: string }[];

  const sidebarSections = ['skills', 'languages', 'certifications'];
  const mainSectionsList = ['summary', 'experience', 'education', 'projects'];

  const renderSidebar = (id: string) => {
    if (!visibleIds.has(id as never)) return null;
    const sideTheme = {
      ...theme,
      text: '#FFFFFF',
      secondary: 'rgba(255,255,255,0.85)',
      muted: 'rgba(255,255,255,0.55)',
      accent: 'rgba(255,255,255,0.15)',
      primary: '#FFFFFF',
    };
    switch (id) {
      case 'skills':
        return <SkillsSection key={id} skills={data.skills} theme={sideTheme} sectionTitleStyle={accentTitle(theme)} showBars />;
      case 'languages':
        return <LanguagesSection key={id} languages={data.languages} theme={sideTheme} sectionTitleStyle={accentTitle(theme)} compact />;
      case 'certifications':
        return <CertificationsSection key={id} certifications={data.certifications} theme={sideTheme} sectionTitleStyle={accentTitle(theme)} />;
      default:
        return null;
    }
  };

  const renderMain = (id: string) => {
    if (!visibleIds.has(id as never)) return null;
    switch (id) {
      case 'summary':
        return <SummarySection key={id} summary={data.summary} theme={theme} sectionTitleStyle={mainTitle(theme)} />;
      case 'experience':
        return <ExperienceSection key={id} experience={data.experience} theme={theme} sectionTitleStyle={mainTitle(theme)} />;
      case 'education':
        return <EducationSection key={id} education={data.education} theme={theme} sectionTitleStyle={mainTitle(theme)} />;
      case 'projects':
        return <ProjectsSection key={id} projects={data.projects} theme={theme} sectionTitleStyle={mainTitle(theme)} />;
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
        fontFamily: '"Space Grotesk", Inter, sans-serif',
        boxSizing: 'border-box',
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: theme.primary,
          padding: '32px 36px 28px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decoration */}
        <div
          style={{
            position: 'absolute',
            top: '-40px',
            right: '-40px',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.05)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-60px',
            right: '120px',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.05)',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', position: 'relative' }}>
          {personal.photo && (
            <img
              src={personal.photo}
              alt={fullName}
              style={{
                width: '88px',
                height: '88px',
                borderRadius: '50%',
                objectFit: 'cover',
                flexShrink: 0,
                border: '3px solid rgba(255,255,255,0.4)',
              }}
            />
          )}
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#FFFFFF', margin: '0 0 4px', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              {fullName}
            </h1>
            {personal.jobTitle && (
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)', margin: '0 0 14px', fontWeight: 500 }}>
                {personal.jobTitle}
              </p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {contactItems.map((item, i) => (
                <span key={i} style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {settings.showIcons && <span>{item.icon}</span>}
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'flex' }}>
        {/* Sidebar */}
        <div
          style={{
            width: '220px',
            flexShrink: 0,
            backgroundColor: theme.secondary,
            padding: '24px 18px',
          }}
        >
          {orderedSections
            .filter((s) => sidebarSections.includes(s.id))
            .map((s) => renderSidebar(s.id))}
        </div>

        {/* Main */}
        <div
          style={{
            flex: 1,
            padding: '24px 28px',
            borderLeft: `4px solid ${theme.primary}`,
          }}
        >
          {orderedSections
            .filter((s) => mainSectionsList.includes(s.id))
            .map((s) => renderMain(s.id))}
        </div>
      </div>
    </div>
  );
}
