import React from 'react';
import type { WorkExperience, ColorTheme } from '@/types';
import { formatDate } from '@/lib/utils';

interface Props {
  experience: WorkExperience[];
  theme: ColorTheme;
  sectionTitleStyle?: React.CSSProperties;
}

export const ExperienceSection = React.memo(function ExperienceSection({
  experience,
  theme,
  sectionTitleStyle,
}: Props) {
  if (!experience.length) return null;

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={sectionTitleStyle ?? defaultTitleStyle(theme)}>Experience</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {experience.map((exp) => (
          <div key={exp.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2px' }}>
              <div>
                <span style={{ fontSize: '13px', fontWeight: 600, color: theme.text }}>{exp.position}</span>
                {exp.company && (
                  <span style={{ fontSize: '12px', color: theme.primary, fontWeight: 500 }}>
                    {' · '}{exp.company}
                  </span>
                )}
              </div>
              <span style={{ fontSize: '11px', color: theme.muted, whiteSpace: 'nowrap', marginLeft: '8px' }}>
                {formatDate(exp.startDate)}{exp.startDate && (exp.current ? ' – Present' : exp.endDate ? ` – ${formatDate(exp.endDate)}` : '')}
              </span>
            </div>
            {exp.location && (
              <p style={{ fontSize: '11px', color: theme.muted, margin: '0 0 4px' }}>{exp.location}</p>
            )}
            {exp.description && (
              <div style={{ fontSize: '11.5px', lineHeight: 1.6, color: theme.text }}>
                {exp.description.split('\n').map((line, i) => (
                  <p key={i} style={{ margin: '0 0 2px' }}>{line}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
});

function defaultTitleStyle(theme: ColorTheme): React.CSSProperties {
  return {
    fontSize: '13px',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: theme.primary,
    borderBottom: `2px solid ${theme.primary}`,
    paddingBottom: '4px',
    marginBottom: '8px',
  };
}
