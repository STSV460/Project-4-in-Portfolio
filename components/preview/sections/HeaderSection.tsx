import React from 'react';
import type { PersonalInfo, ColorTheme } from '@/types';

interface Props {
  personal: PersonalInfo;
  theme: ColorTheme;
  showIcons?: boolean;
  layout?: 'sidebar' | 'inline' | 'centered';
}

export const HeaderSection = React.memo(function HeaderSection({
  personal,
  theme,
  showIcons = true,
  layout = 'inline',
}: Props) {
  const fullName = `${personal.firstName} ${personal.lastName}`.trim();

  const contactItems = [
    personal.email && { icon: '✉', label: personal.email },
    personal.phone && { icon: '☎', label: personal.phone },
    personal.location && { icon: '◎', label: personal.location },
    personal.website && { icon: '◈', label: personal.website },
    personal.linkedin && { icon: '⬡', label: personal.linkedin },
    personal.github && { icon: '⬡', label: personal.github },
  ].filter(Boolean) as { icon: string; label: string }[];

  if (layout === 'centered') {
    return (
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        {personal.photo && (
          <img
            src={personal.photo}
            alt={fullName}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              objectFit: 'cover',
              margin: '0 auto 12px',
              display: 'block',
              border: `3px solid ${theme.primary}`,
            }}
          />
        )}
        <h1 style={{ fontSize: '28px', fontWeight: 700, color: theme.text, margin: 0, lineHeight: 1.2 }}>
          {fullName}
        </h1>
        {personal.jobTitle && (
          <p style={{ fontSize: '14px', color: theme.primary, fontWeight: 500, margin: '4px 0 12px' }}>
            {personal.jobTitle}
          </p>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
          {contactItems.map((item, i) => (
            <span key={i} style={{ fontSize: '11px', color: theme.secondary }}>
              {showIcons && <span style={{ marginRight: '3px' }}>{item.icon}</span>}
              {item.label}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (layout === 'sidebar') {
    return (
      <div style={{ marginBottom: '20px' }}>
        {personal.photo && (
          <img
            src={personal.photo}
            alt={fullName}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              objectFit: 'cover',
              marginBottom: '12px',
              border: `3px solid ${theme.primary}`,
            }}
          />
        )}
        <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#FFFFFF', margin: '0 0 4px', lineHeight: 1.2 }}>
          {fullName}
        </h1>
        {personal.jobTitle && (
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', fontWeight: 500, margin: '0 0 16px' }}>
            {personal.jobTitle}
          </p>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {contactItems.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {showIcons && (
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', minWidth: '14px' }}>
                  {item.icon}
                </span>
              )}
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)', wordBreak: 'break-all' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // inline (default)
  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
        {personal.photo && (
          <img
            src={personal.photo}
            alt={fullName}
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              objectFit: 'cover',
              flexShrink: 0,
              border: `3px solid ${theme.primary}`,
            }}
          />
        )}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '26px', fontWeight: 700, color: theme.text, margin: '0 0 2px', lineHeight: 1.2 }}>
            {fullName}
          </h1>
          {personal.jobTitle && (
            <p style={{ fontSize: '14px', color: theme.primary, fontWeight: 500, margin: '0 0 10px' }}>
              {personal.jobTitle}
            </p>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {contactItems.map((item, i) => (
              <span key={i} style={{ fontSize: '11px', color: theme.secondary, display: 'flex', alignItems: 'center', gap: '3px' }}>
                {showIcons && <span>{item.icon}</span>}
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});
