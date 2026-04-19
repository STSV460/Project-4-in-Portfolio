import React from 'react';
import type { ColorTheme } from '@/types';

interface Props {
  summary: string;
  theme: ColorTheme;
  sectionTitleStyle?: React.CSSProperties;
}

export const SummarySection = React.memo(function SummarySection({
  summary,
  theme,
  sectionTitleStyle,
}: Props) {
  if (!summary) return null;

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={sectionTitleStyle ?? defaultTitleStyle(theme)}>Summary</div>
      <p style={{ fontSize: '12px', lineHeight: 1.7, color: theme.text, margin: 0 }}>{summary}</p>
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
