'use client';

import { create } from 'zustand';
import type { SectionId } from '@/types';

interface UIStore {
  activeSectionId: SectionId | null;
  activeItemId: string | null;
  isExporting: boolean;
  templatePickerOpen: boolean;
  themePickerOpen: boolean;
  editorTab: 'content' | 'design';
  previewZoom: number;
  showATSWarning: boolean;

  setActiveSection: (id: SectionId | null) => void;
  setActiveItem: (id: string | null) => void;
  setExporting: (v: boolean) => void;
  setTemplatePickerOpen: (v: boolean) => void;
  setThemePickerOpen: (v: boolean) => void;
  setEditorTab: (tab: 'content' | 'design') => void;
  setPreviewZoom: (zoom: number) => void;
  dismissATSWarning: () => void;
}

export const useUIStore = create<UIStore>()((set) => ({
  activeSectionId: 'personal',
  activeItemId: null,
  isExporting: false,
  templatePickerOpen: false,
  themePickerOpen: false,
  editorTab: 'content',
  previewZoom: 1,
  showATSWarning: false,

  setActiveSection: (id) => set({ activeSectionId: id }),
  setActiveItem: (id) => set({ activeItemId: id }),
  setExporting: (v) => set({ isExporting: v }),
  setTemplatePickerOpen: (v) => set({ templatePickerOpen: v }),
  setThemePickerOpen: (v) => set({ themePickerOpen: v }),
  setEditorTab: (tab) => set({ editorTab: tab }),
  setPreviewZoom: (zoom) => set({ previewZoom: zoom }),
  dismissATSWarning: () => set({ showATSWarning: false }),
}));
