import React from 'react';
import type { TemplateProps } from './ModernTemplate';
import { SummarySection } from '../sections/SummarySection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { EducationSection } from '../sections/EducationSection';
import { SkillsSection } from '../sections/SkillsSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { LanguagesSection } from '../sections/LanguagesSection';
import { formatDate } from '@/lib/utils';

const titleStyle = (theme: TemplateProps['theme']): React.CSSProperties => ({
  fontSize: '12px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: theme.text,
  borderBottom: `1px solid ${theme.text}`,
  paddingBottom: '3px',
  marginBottom: '8px',
});

export function ClassicTemplate({ data, settings, theme }: TemplateProps) {
  const orderedSections = [...data.sections].sort((a, b) => a.order - b.order);
  const visibleIds = new Set(orderedSections.filter((s) => s.visible).map((s) => s.id));

  const renderSection = (id: string) => {
    if (!visibleIds.has(id as never)) return null;
    const ts = titleStyle(theme);
    switch (id) {
      case 'summary':
        return <SummarySection key={id} summary={data.summary} theme={theme} sectionTitleStyle={ts} />;
      case 'experience':
        return <ExperienceSection key={id} experience={data.experience} theme={theme} sectionTitleStyle={ts} />;
      case 'education':
        return <EducationSection key={id} education={data.education} theme={theme} sectionTitleStyle={ts} />;
      case 'skills':
        return <SkillsSection key={id} skills={data.skills} theme={theme} sectionTitleStyle={ts} />;
      case 'projects':
        return <ProjectsSection key={id} projects={data.projects} theme={theme} sectionTitleStyle={ts} />;
      case 'certifications':
        return <CertificationsSection key={id} certifications={data.certifications} theme={theme} sectionTitleStyle={ts} />;
      case 'languages':
        return <LanguagesSection key={id} languages={data.languages} theme={theme} sectionTitleStyle={ts} />;
      default:
        return null;
    }
  };

  const { personal } = data;
  const fullName = `${personal.firstName} ${personal.lastName}`.trim();
  const contactItems = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
    personal.github,
  ].filter(Boolean);

  return (
    <div
      style={{
        width: '794px',
        minHeight: '1123px',
        backgroundColor: theme.background,
        fontFamily: 'Georgia, "Times New Roman", serif',
        padding: '48px 56px',
        boxSizing: 'border-box',
        color: theme.text,
      }}
    >
      {visibleIds.has('personal') && (
        <div style={{ textAlign: 'center', marginBottom: '24px', paddingBottom: '20px', borderBottom: `2px solid ${theme.text}` }}>
          <h1 style={{ fontSize: '30px', fontWeight: 700, letterSpacing: '0.05em', margin: '0 0 4px', color: theme.text, fontFamily: 'Georgia, serif' }}>
            {fullName.toUpperCase()}
          </h1>
          {personal.jobTitle && (
            <p style={{ fontSize: '14px', color: theme.secondary, margin: '0 0 12px', fontStyle: 'italic' }}>
              {personal.jobTitle}
            </p>
          )}
          <div style={{ fontSize: '11px', color: theme.secondary, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
            {contactItems.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
      )}

      {orderedSections
        .filter((s) => s.id !== 'personal')
        .map((s) => renderSection(s.id))}
    </div>
  );
}
