'use client';

import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface Props {
  onSubmit: (values: { companyName: string; role: string; jobDescription: string }) => void;
  isRunning: boolean;
}

export function JobDetailsForm({ onSubmit, isRunning }: Props) {
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!companyName.trim()) e.companyName = 'Required';
    if (!role.trim()) e.role = 'Required';
    if (jobDescription.trim().length < 50) e.jobDescription = 'Paste full JD (min 50 chars)';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ companyName: companyName.trim(), role: role.trim(), jobDescription: jobDescription.trim() });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="company" className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5 block">
            Company
          </Label>
          <Input
            id="company"
            placeholder="e.g. Zapier"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="h-9 text-sm"
            disabled={isRunning}
          />
          {errors.companyName && <p className="text-xs text-red-500 mt-1">{errors.companyName}</p>}
        </div>
        <div>
          <Label htmlFor="role" className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5 block">
            Role
          </Label>
          <Input
            id="role"
            placeholder="e.g. AI Engineer"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="h-9 text-sm"
            disabled={isRunning}
          />
          {errors.role && <p className="text-xs text-red-500 mt-1">{errors.role}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="jd" className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5 block">
          Job Description <span className="normal-case font-normal text-slate-400">(required)</span>
        </Label>
        <textarea
          id="jd"
          rows={12}
          placeholder="Paste the full job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          disabled={isRunning}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 resize-y disabled:opacity-60 transition-colors"
        />
        <div className="flex items-center justify-between mt-1">
          {errors.jobDescription ? (
            <p className="text-xs text-red-500">{errors.jobDescription}</p>
          ) : (
            <p className="text-xs text-slate-400">{jobDescription.length} chars</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isRunning}
        className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-900/20 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
      >
        {isRunning ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Generate Tailored Resume
          </>
        )}
      </button>
    </form>
  );
}
