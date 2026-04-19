'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { TooltipProvider } from '@/components/ui/tooltip';
import { TopToolbar } from './toolbar/TopToolbar';
import { EditorPanel } from './EditorPanel';
import { PreviewPanel } from './PreviewPanel';
import { TemplatePicker } from './toolbar/TemplatePicker';
import { ThemePicker } from './toolbar/ThemePicker';
import { useExport } from '@/hooks/useExport';
import { useResumeStore } from '@/store/resumeStore';
import type { PageSize } from '@/types';

export function BuilderShell() {
  const { exportRef, exportPDF } = useExport();
  const { undo, redo } = useResumeStore();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) { e.preventDefault(); redo(); }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [undo, redo]);

  return (
    <TooltipProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col h-screen overflow-hidden bg-slate-50"
      >
        <TopToolbar onExport={(pageSize: PageSize) => exportPDF(pageSize)} />
        <div className="flex flex-1 overflow-hidden">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex"
          >
            <EditorPanel />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-1 overflow-hidden"
          >
            <PreviewPanel exportRef={exportRef} />
          </motion.div>
        </div>
      </motion.div>
      <TemplatePicker />
      <ThemePicker />
    </TooltipProvider>
  );
}
