'use client';

import React, { forwardRef } from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { getTheme } from '@/lib/templates/themeConfig';
import { ModernTemplate } from './templates/ModernTemplate';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { CreativeTemplate } from './templates/CreativeTemplate';
import type { ResumeData, ResumeSettings } from '@/types';

interface Props {
  data?: ResumeData;
  settings?: ResumeSettings;
  forExport?: boolean;
  scale?: number;
}

export const ResumePreview = forwardRef<HTMLDivElement, Props>(function ResumePreview(
  { data: dataProp, settings: settingsProp, forExport = false, scale = 1 },
  ref
) {
  const storeData = useResumeStore((s) => s.data);
  const storeSettings = useResumeStore((s) => s.settings);

  const data = dataProp ?? storeData;
  const settings = settingsProp ?? storeSettings;
  const theme = getTheme(settings.themeId);

  const templateProps = { data, settings, theme, forExport };

  const template = (() => {
    switch (settings.templateId) {
      case 'modern':
        return <ModernTemplate {...templateProps} />;
      case 'classic':
        return <ClassicTemplate {...templateProps} />;
      case 'creative':
        return <CreativeTemplate {...templateProps} />;
    }
  })();

  if (forExport) {
    return (
      <div ref={ref} style={{ display: 'inline-block' }}>
        {template}
      </div>
    );
  }

  return (
    <div
      style={{
        transformOrigin: 'top center',
        transform: `scale(${scale})`,
        display: 'inline-block',
      }}
    >
      <div
        ref={ref}
        style={{
          boxShadow: '0 4px 32px rgba(0,0,0,0.12)',
          borderRadius: '2px',
          overflow: 'hidden',
        }}
      >
        {template}
      </div>
    </div>
  );
});
