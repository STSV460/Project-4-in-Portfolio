import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern',
    desc: 'Two-column layout for tech roles',
    accent: '#2563EB',
    bg: '#EFF6FF',
    sidebar: true,
  },
  {
    id: 'classic',
    name: 'Classic',
    desc: 'Traditional & ATS-optimized',
    accent: '#1E293B',
    bg: '#F8FAFC',
    sidebar: false,
  },
  {
    id: 'creative',
    name: 'Creative',
    desc: 'Bold header — stand out',
    accent: '#7C3AED',
    bg: '#F5F3FF',
    sidebar: true,
  },
];

export function TemplateShowcase() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Three distinct templates</h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Each template is designed for a different purpose. Switch between them instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
          {TEMPLATES.map((t) => (
            <div key={t.id} className="group">
              {/* Preview thumbnail */}
              <div
                className="rounded-xl overflow-hidden border border-slate-200 shadow-sm group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300 mb-4"
                style={{ aspectRatio: '794/1123', backgroundColor: t.bg }}
              >
                {t.sidebar ? (
                  <div className="flex h-full">
                    <div className="w-[30%] h-full" style={{ backgroundColor: t.accent }} />
                    <div className="flex-1 p-4 space-y-3">
                      <div className="h-3 w-2/3 rounded" style={{ backgroundColor: t.accent, opacity: 0.6 }} />
                      <div className="h-2 w-1/2 rounded bg-slate-200" />
                      <div className="space-y-1.5 mt-4">
                        {[80, 90, 70, 85, 75].map((w, i) => (
                          <div key={i} className="h-1.5 rounded bg-slate-200" style={{ width: `${w}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 space-y-3">
                    <div className="text-center space-y-1.5 pb-3 border-b border-slate-200">
                      <div className="h-3 w-1/2 rounded mx-auto" style={{ backgroundColor: t.accent }} />
                      <div className="h-2 w-1/3 rounded mx-auto bg-slate-200" />
                    </div>
                    <div className="space-y-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="space-y-1">
                          <div className="h-2 w-1/3 rounded" style={{ backgroundColor: t.accent, opacity: 0.6 }} />
                          {[85, 70].map((w, j) => <div key={j} className="h-1.5 rounded bg-slate-200" style={{ width: `${w}%` }} />)}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <h3 className="font-semibold text-slate-900">{t.name}</h3>
              <p className="text-sm text-slate-500">{t.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/builder">
            <Button size="lg" variant="outline" className="gap-2 border-slate-300 text-slate-700 hover:bg-slate-100">
              Try all templates <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
