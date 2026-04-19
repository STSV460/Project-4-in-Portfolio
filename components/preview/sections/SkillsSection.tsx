import React from 'react';
import type { Skill, ColorTheme } from '@/types';

interface Props {
  skills: Skill[];
  theme: ColorTheme;
  sectionTitleStyle?: React.CSSProperties;
  showBars?: boolean;
}

const LEVEL_PCT: Record<Skill['level'], number> = {
  Beginner: 25,
  Intermediate: 50,
  Advanced: 75,
  Expert: 100,
};

export const SkillsSection = React.memo(function SkillsSection({
  skills,
  theme,
  sectionTitleStyle,
  showBars = false,
}: Props) {
  if (!skills.length) return null;

  const categories = Array.from(new Set(skills.map((s) => s.category))).filter(Boolean);

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={sectionTitleStyle ?? defaultTitleStyle(theme)}>Skills</div>
      {showBars ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {skills.map((skill) => (
            <div key={skill.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                <span style={{ fontSize: '12px', color: theme.text }}>{skill.name}</span>
                <span style={{ fontSize: '10px', color: theme.muted }}>{skill.level}</span>
              </div>
              <div style={{ height: '4px', backgroundColor: theme.accent, borderRadius: '2px' }}>
                <div
                  style={{
                    width: `${LEVEL_PCT[skill.level]}%`,
                    height: '100%',
                    backgroundColor: theme.primary,
                    borderRadius: '2px',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          {categories.length > 1 ? (
            categories.map((cat) => (
              <div key={cat} style={{ marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: theme.secondary, marginBottom: '4px', display: 'block' }}>
                  {cat}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {skills
                    .filter((s) => s.category === cat)
                    .map((skill) => (
                      <span
                        key={skill.id}
                        style={{
                          fontSize: '11px',
                          padding: '2px 8px',
                          backgroundColor: theme.accent,
                          color: theme.primary,
                          borderRadius: '12px',
                          fontWeight: 500,
                        }}
                      >
                        {skill.name}
                      </span>
                    ))}
                </div>
              </div>
            ))
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  style={{
                    fontSize: '11px',
                    padding: '2px 8px',
                    backgroundColor: theme.accent,
                    color: theme.primary,
                    borderRadius: '12px',
                    fontWeight: 500,
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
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
