'use client';

import { Layout, Palette, Undo2, Redo2, FileText, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { useResumeStore } from '@/store/resumeStore';
import { useUIStore } from '@/store/uiStore';
import { ExportButton } from './ExportButton';
import { cn } from '@/lib/utils';
import type { PageSize } from '@/types';

interface Props {
  onExport: (pageSize: PageSize) => void;
}

function ToolbarBtn({
  onClick,
  disabled,
  children,
  title,
  className,
}: {
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  title?: string;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors',
        className
      )}
    >
      {children}
    </button>
  );
}

export function TopToolbar({ onExport }: Props) {
  const { undo, redo, historyIndex, history } = useResumeStore();
  const { setTemplatePickerOpen, setThemePickerOpen } = useUIStore();

  return (
    <header className="h-14 border-b border-slate-200 bg-white flex items-center px-4 gap-1 shrink-0 z-10">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-3">
        <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center">
          <FileText className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-slate-800 text-sm hidden sm:block">ResumeForge</span>
      </div>

      <Separator orientation="vertical" className="h-6 mx-1" />

      <ToolbarBtn onClick={undo} disabled={historyIndex <= 0} title="Undo (Ctrl+Z)">
        <Undo2 className="h-4 w-4" />
      </ToolbarBtn>

      <ToolbarBtn onClick={redo} disabled={historyIndex >= history.length - 1} title="Redo (Ctrl+Y)">
        <Redo2 className="h-4 w-4" />
      </ToolbarBtn>

      <Separator orientation="vertical" className="h-6 mx-1" />

      <ToolbarBtn onClick={() => setTemplatePickerOpen(true)} title="Switch template">
        <Layout className="h-3.5 w-3.5" /> Template
      </ToolbarBtn>

      <ToolbarBtn onClick={() => setThemePickerOpen(true)} title="Change color theme">
        <Palette className="h-3.5 w-3.5" /> Theme
      </ToolbarBtn>

      <Separator orientation="vertical" className="h-6 mx-1" />

      <Link
        href="/ai-tailor"
        title="AI Resume Tailor"
        className={cn(
          'inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium rounded-md transition-colors',
          'bg-gradient-to-r from-violet-50 to-blue-50 text-violet-700 hover:from-violet-100 hover:to-blue-100 border border-violet-200'
        )}
      >
        <Sparkles className="h-3.5 w-3.5" /> AI Tailor
      </Link>

      <div className="flex-1" />

      <ExportButton onExport={onExport} />
    </header>
  );
}
