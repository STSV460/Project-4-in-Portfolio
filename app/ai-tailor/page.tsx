import type { Metadata } from 'next';
import { TailorShell } from '@/components/ai-tailor/TailorShell';

export const metadata: Metadata = {
  title: 'AI Resume Tailor — ResumeForge',
  description: 'Tailor your resume to any job description in seconds using Claude AI and Tavily.',
};

export default function AiTailorPage() {
  return <TailorShell />;
}
