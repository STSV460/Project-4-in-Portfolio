'use client';

import { Textarea } from '@/components/ui/textarea';
import { useResumeStore } from '@/store/resumeStore';

export function SummaryForm() {
  const { data, updateSummary } = useResumeStore();

  return (
    <div className="p-4">
      <p className="text-xs text-slate-500 mb-3">
        Write 2–3 sentences highlighting your experience, key skills, and career goals.
      </p>
      <Textarea
        value={data.summary}
        onChange={(e) => updateSummary(e.target.value)}
        placeholder="Passionate developer with X years of experience..."
        className="text-sm min-h-[120px] resize-y"
      />
      <p className="text-xs text-slate-400 mt-1.5 text-right">{data.summary.length} chars</p>
    </div>
  );
}
