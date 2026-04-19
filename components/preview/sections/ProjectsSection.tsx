import React from 'react';
import type { Project, ColorTheme } from '@/types';

interface Props {
  projects: Project[];
  theme: ColorTheme;
  sectionTitleStyle?: React.CSSProperties;
}

export const ProjectsSection = React.memo(function ProjectsSection({
  projects,
  theme,
  sectionTitleStyle,
}: Props) {
  if (!projects.length) return null;

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={sectionTitleStyle ?? defaultTitleStyle(theme)}>Projects</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {projects.map((proj) => (
          <div key={proj.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: theme.text }}>{proj.name}</span>
              {proj.url && (
                <span style={{ fontSize: '10px', color: theme.primary }}>{proj.url}</span>
              )}
              {proj.github && (
                <span style={{ fontSize: '10px', color: theme.muted }}>{proj.github}</span>
              )}
            </div>
            {proj.description && (
              <p style={{ fontSize: '11.5px', lineHeight: 1.6, color: theme.text, margin: '0 0 4px' }}>
                {proj.description}
              </p>
            )}
            {proj.technologies.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {proj.technologies.map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '10px',
                      padding: '1px 6px',
                      backgroundColor: theme.accent,
                      color: theme.secondary,
                      borderRadius: '10px',
                    }}
                  >
                    {tech}
                  </span>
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
