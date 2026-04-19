'use client';

import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useUIStore } from '@/store/uiStore';
import type { PageSize } from '@/types';

interface Props {
  onExport: (pageSize: PageSize) => void;
}

export function ExportButton({ onExport }: Props) {
  const isExporting = useUIStore((s) => s.isExporting);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-md disabled:opacity-50 transition-all"
        disabled={isExporting}
      >
        {isExporting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Download className="h-4 w-4" />
        )}
        {isExporting ? 'Exporting...' : 'Export PDF'}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onExport('A4')}>
          <Download className="h-4 w-4 mr-2" /> A4 Format
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onExport('Letter')}>
          <Download className="h-4 w-4 mr-2" /> US Letter Format
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
