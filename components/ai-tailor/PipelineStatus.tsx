'use client';

import { CheckCircle2, Circle, Loader2, AlertTriangle, MinusCircle } from 'lucide-react';
import type { PipelineStep } from '@/types/aiTailor';
import { cn } from '@/lib/utils';

interface Props {
  steps: PipelineStep[];
  fatalError: string | null;
}

function StepIcon({ status }: { status: PipelineStep['status'] }) {
  switch (status) {
    case 'done':
      return <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />;
    case 'running':
      return <Loader2 className="h-5 w-5 text-blue-500 animate-spin shrink-0" />;
    case 'error':
      return <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />;
    case 'skipped':
      return <MinusCircle className="h-5 w-5 text-slate-300 shrink-0" />;
    default:
      return <Circle className="h-5 w-5 text-slate-300 shrink-0" />;
  }
}

export function PipelineStatus({ steps, fatalError }: Props) {
  const doneCount = steps.filter((s) => s.status === 'done').length;
  const totalCount = steps.length;
  const pct = Math.round((doneCount / totalCount) * 100);

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div>
        <div className="flex items-center justify-between mb-1.5 text-xs text-slate-500">
          <span className="font-medium">Pipeline Progress</span>
          <span>{doneCount}/{totalCount} steps</span>
        </div>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {steps.map((step, i) => (
          <div
            key={step.id}
            className={cn(
              'flex items-start gap-3 p-3 rounded-xl border transition-all',
              step.status === 'running' && 'bg-blue-50 border-blue-200',
              step.status === 'done' && 'bg-emerald-50/60 border-emerald-100',
              step.status === 'error' && 'bg-amber-50 border-amber-200',
              step.status === 'pending' && 'bg-slate-50 border-slate-100 opacity-60',
              step.status === 'skipped' && 'bg-slate-50 border-slate-100 opacity-40',
            )}
          >
            {/* Step number + icon */}
            <div className="flex flex-col items-center gap-1 pt-0.5">
              <StepIcon status={step.status} />
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    'w-px h-4 rounded-full',
                    step.status === 'done' ? 'bg-emerald-300' : 'bg-slate-200'
                  )}
                />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className={cn(
                'text-sm font-semibold',
                step.status === 'running' && 'text-blue-700',
                step.status === 'done' && 'text-emerald-700',
                step.status === 'error' && 'text-amber-700',
                step.status === 'pending' && 'text-slate-600',
              )}>
                {step.label}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{step.description}</p>
              {step.detail && (
                <p className={cn(
                  'text-xs mt-1 font-medium',
                  step.status === 'done' && 'text-emerald-600',
                  step.status === 'error' && 'text-amber-600',
                  step.status === 'running' && 'text-blue-600',
                )}>
                  {step.detail}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Fatal error */}
      {fatalError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
          <p className="text-sm font-semibold text-red-700 mb-1">Pipeline Failed</p>
          <p className="text-xs text-red-600">{fatalError}</p>
          <p className="text-xs text-red-500 mt-2">
            Check your <code className="bg-red-100 px-1 rounded">ANTHROPIC_API_KEY</code> in{' '}
            <code className="bg-red-100 px-1 rounded">.env.local</code>
          </p>
        </div>
      )}
    </div>
  );
}
