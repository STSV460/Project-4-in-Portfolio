import React from 'react';
import type { Certification, ColorTheme } from '@/types';
import { formatDate } from '@/lib/utils';

interface Props {
  certifications: Certification[];
  theme: ColorTheme;
  sectionTitleStyle?: React.CSSProperties;
}

export const CertificationsSection = React.memo(function CertificationsSection({
  certifications,
  theme,
  sectionTitleStyle,
}: Props) {
  if (!certifications.length) return null;

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={sectionTitleStyle ?? defaultTitleStyle(theme)}>Certifications</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {certifications.map((cert) => (
          <div key={cert.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '12px', fontWeight: 600, color: theme.text }}>{cert.name}</span>
              {cert.issuer && (
                <p style={{ fontSize: '11px', color: theme.secondary, margin: '1px 0 0' }}>
                  {cert.issuer}
                  {cert.credentialId && ` · ${cert.credentialId}`}
                </p>
              )}
            </div>
            {cert.date && (
              <span style={{ fontSize: '11px', color: theme.muted, whiteSpace: 'nowrap', marginLeft: '8px' }}>
                {formatDate(cert.date)}
                {cert.expiryDate && ` – ${formatDate(cert.expiryDate)}`}
              </span>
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
