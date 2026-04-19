import React from 'react';
import type { Language, ColorTheme } from '@/types';

interface Props {
  languages: Language[];
  theme: ColorTheme;
  sectionTitleStyle?: React.CSSProperties;
  compact?: boolean;
}

const PROFICIENCY_DOTS: Record<Language['proficiency'], number> = {
  Elementary: 1,
  'Limited Working': 2,
  'Professional Working': 3,
  'Full Professional': 4,
  Native: 5,
};

export const LanguagesSection = React.memo(function LanguagesSection({
  languages,
  theme,
  sectionTitleStyle,
  compact = false,
}: Props) {
  if (!languages.length) return null;

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={sectionTitleStyle ?? defaultTitleStyle(theme)}>Languages</div>
      <div style={{ display: 'flex', flexDirection: compact ? 'column' : 'row', flexWrap: 'wrap', gap: '8px' }}>
        {languages.map((lang) => (
          <div key={lang.id} style={{ minWidth: compact ? 'auto' : '100px' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: theme.text }}>{lang.name}</div>
            <div style={{ fontSize: '10px', color: theme.muted }}>{lang.proficiency}</div>
            <div style={{ display: 'flex', gap: '3px', marginTop: '3px' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  style={{
                    width: '10px',
                    height: '4px',
                    borderRadius: '2px',
                    backgroundColor:
                      n <= PROFICIENCY_DOTS[lang.proficiency] ? theme.primary : theme.accent,
                  }}
                />
              ))}
            </div>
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
