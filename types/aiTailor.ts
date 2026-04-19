export type PipelineStepId = 'research' | 'tailoring' | 'scoring' | 'improvement';

export type StepStatus = 'pending' | 'running' | 'done' | 'skipped' | 'error';

export interface PipelineStep {
  id: PipelineStepId;
  label: string;
  description: string;
  status: StepStatus;
  detail?: string;
}

export type SSEEventType =
  | 'step_start'
  | 'step_done'
  | 'step_error'
  | 'result'
  | 'done'
  | 'fatal_error';

export interface SSEEvent {
  type: SSEEventType;
  stepId?: PipelineStepId;
  detail?: string;
  score?: number;
  tailoredData?: import('./resume').ResumeData;
  error?: string;
}

export const INITIAL_STEPS: PipelineStep[] = [
  {
    id: 'research',
    label: 'Company Research',
    description: 'Searching for company info and culture via Tavily',
    status: 'pending',
  },
  {
    id: 'tailoring',
    label: 'Resume Tailoring',
    description: 'Claude rewrites summary, experience, skills and projects',
    status: 'pending',
  },
  {
    id: 'scoring',
    label: 'Quality Scoring',
    description: 'Claude scores the tailored resume 0–100 for ATS fit',
    status: 'pending',
  },
  {
    id: 'improvement',
    label: 'Auto-Improvement',
    description: 'Re-tailoring if initial score is below 85',
    status: 'pending',
  },
];
