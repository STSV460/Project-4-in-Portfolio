'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Sparkles, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useResumeStore } from '@/store/resumeStore';
import { JobDetailsForm } from './JobDetailsForm';
import { PipelineStatus } from './PipelineStatus';
import { TailoredPreview } from './TailoredPreview';
import { INITIAL_STEPS } from '@/types/aiTailor';
import type { PipelineStep, SSEEvent, PipelineStepId } from '@/types/aiTailor';
import type { ResumeData } from '@/types';

type Phase = 'form' | 'running' | 'done' | 'error';

export function TailorShell() {
  const resumeData = useResumeStore((s) => s.data);
  const [phase, setPhase] = useState<Phase>('form');
  const [steps, setSteps] = useState<PipelineStep[]>(INITIAL_STEPS);
  const [tailoredData, setTailoredData] = useState<ResumeData | null>(null);
  const [fatalError, setFatalError] = useState<string | null>(null);

  const updateStep = (id: PipelineStepId, partial: Partial<PipelineStep>) => {
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, ...partial } : s)));
  };

  const handleSSEEvent = (event: SSEEvent) => {
    switch (event.type) {
      case 'step_start':
        updateStep(event.stepId!, { status: 'running', detail: undefined });
        break;
      case 'step_done':
        updateStep(event.stepId!, { status: 'done', detail: event.detail });
        break;
      case 'step_error':
        updateStep(event.stepId!, { status: 'error', detail: event.detail });
        break;
      case 'result':
        if (event.tailoredData) setTailoredData(event.tailoredData);
        break;
      case 'done':
        setPhase('done');
        break;
      case 'fatal_error':
        setFatalError(event.error ?? 'Unknown error');
        setPhase('error');
        break;
    }
  };

  const handleSubmit = async (values: { companyName: string; role: string; jobDescription: string }) => {
    setPhase('running');
    setSteps(INITIAL_STEPS.map((s) => ({ ...s, status: 'pending', detail: undefined })));
    setTailoredData(null);
    setFatalError(null);

    try {
      const response = await fetch('/api/tailor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData, ...values }),
      });

      if (!response.ok || !response.body) {
        setFatalError(`API error ${response.status}`);
        setPhase('error');
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const chunks = buffer.split('\n\n');
        buffer = chunks.pop() ?? '';

        for (const chunk of chunks) {
          const dataLine = chunk.split('\n').find((l) => l.startsWith('data: '));
          if (!dataLine) continue;
          try {
            const event: SSEEvent = JSON.parse(dataLine.slice(6));
            handleSSEEvent(event);
          } catch {
            // malformed chunk — skip
          }
        }
      }
    } catch (err) {
      setFatalError(String(err));
      setPhase('error');
    }
  };

  const handleReset = () => {
    setPhase('form');
    setSteps(INITIAL_STEPS.map((s) => ({ ...s, status: 'pending', detail: undefined })));
    setTailoredData(null);
    setFatalError(null);
  };

  const isRunning = phase === 'running';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <header className="h-14 bg-white border-b border-slate-200 flex items-center px-4 gap-3 shrink-0">
        <Link href="/builder" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft className="h-3.5 w-3.5" /> Builder
        </Link>
        <div className="w-px h-4 bg-slate-200" />
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-violet-500 to-blue-600 rounded-md flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-slate-800 text-sm">AI Resume Tailor</span>
        </div>
        <div className="flex-1" />
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 transition-colors">
          <FileText className="h-3.5 w-3.5" /> ResumeForge
        </Link>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {phase === 'done' && tailoredData ? (
          /* Full-screen preview when done */
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 p-6 overflow-auto"
          >
            <TailoredPreview tailoredData={tailoredData} onReset={handleReset} />
          </motion.div>
        ) : (
          /* Two-column form + status */
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-auto">
            {/* Left — Job Details */}
            <div className="p-8 border-r border-slate-200 overflow-auto">
              <div className="max-w-lg">
                <div className="mb-6">
                  <h1 className="text-xl font-bold text-slate-900">Tailor your resume with AI</h1>
                  <p className="text-sm text-slate-500 mt-1">
                    Paste any job description. Claude researches the company, rewrites your resume, and scores it.
                  </p>
                </div>

                {/* Base resume indicator */}
                <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-100 rounded-xl mb-6">
                  <FileText className="h-4 w-4 text-blue-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-blue-700">Using your saved resume</p>
                    <p className="text-xs text-blue-500 truncate">
                      {resumeData.personal.firstName} {resumeData.personal.lastName} · {resumeData.personal.jobTitle}
                    </p>
                  </div>
                  <Link href="/builder" className="ml-auto text-xs text-blue-600 hover:underline shrink-0">Edit</Link>
                </div>

                <JobDetailsForm onSubmit={handleSubmit} isRunning={isRunning} />
              </div>
            </div>

            {/* Right — Pipeline Status */}
            <div className="p-8 overflow-auto">
              <div className="max-w-lg">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-slate-900">Pipeline Status</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    {isRunning ? 'Running...' : 'Waiting for job details'}
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {(isRunning || phase === 'error') ? (
                    <motion.div
                      key="status"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <PipelineStatus steps={steps} fatalError={fatalError} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      {/* Decorative pipeline illustration */}
                      <div className="relative mb-6">
                        <div className="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                          <Sparkles className="w-6 h-6 text-violet-500" />
                        </div>
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-slate-200" />
                      </div>
                      <div className="space-y-2 w-full max-w-xs">
                        {INITIAL_STEPS.map((step) => (
                          <div key={step.id} className="flex items-center gap-3 px-4 py-2.5 bg-white rounded-xl border border-slate-100 opacity-50">
                            <div className="w-2 h-2 rounded-full bg-slate-300 shrink-0" />
                            <span className="text-xs font-medium text-slate-600">{step.label}</span>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-slate-400 mt-6">Fill in job details and click Generate</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
