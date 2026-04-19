import React from 'react';
import type { Education, ColorTheme } from '@/types';
import { formatDate } from '@/lib/utils';

interface Props {
  education: Education[];
  theme: ColorTheme;
  sectionTitleStyle?: React.CSSProperties;
}

export const EducationSection = React.memo(function EducationSection({
  education,
  theme,
  sectionTitleStyle,
}: Props) {
  if (!education.length) return null;

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={sectionTitleStyle ?? defaultTitleStyle(theme)}>Education</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {education.map((edu) => (
          <div key={edu.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span style={{ fontSize: '13px', fontWeight: 600, color: theme.text }}>{edu.institution}</span>
                <p style={{ fontSize: '12px', color: theme.secondary, margin: '1px 0 0' }}>
                  {[edu.degree, edu.field].filter(Boolean).join(' in ')}
                  {edu.gpa && ` · GPA: ${edu.gpa}`}
                </p>
              </div>
              <span style={{ fontSize: '11px', color: theme.muted, whiteSpace: 'nowrap', marginLeft: '8px' }}>
                {formatDate(edu.startDate)}{edu.startDate && (edu.current ? ' – Present' : edu.endDate ? ` – ${formatDate(edu.endDate)}` : '')}
              </span>
            </div>
            {edu.location && (
              <p style={{ fontSize: '11px', color: theme.muted, margin: '2px 0 0' }}>{edu.location}</p>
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
