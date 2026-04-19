'use client';

import { Eye, Layers, Palette, GripVertical, Download, Lock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI Resume Tailor',
    desc: 'Paste any job description. Claude researches the company, rewrites your resume, and scores it 0–100.',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: Eye,
    title: 'Real-time Preview',
    desc: 'See your resume update instantly as you type. No manual refresh, no delays.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Layers,
    title: '3 Professional Templates',
    desc: 'Modern two-column, Classic ATS-friendly, and Creative bold — pick what fits your role.',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: Palette,
    title: '12 Color Themes',
    desc: 'Ocean Blue to Coral — switch themes in one click and see it applied immediately.',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    icon: GripVertical,
    title: 'Drag & Drop Sections',
    desc: 'Reorder resume sections by dragging. Hide sections you don\'t need.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Download,
    title: 'PDF Export',
    desc: 'Export pixel-perfect PDF in A4 or US Letter format. Print-ready quality.',
    color: 'bg-red-50 text-red-600',
  },
  {
    icon: Lock,
    title: 'Private by Default',
    desc: 'All data stays in your browser\'s local storage. No account, no servers, no tracking.',
    color: 'bg-slate-50 text-slate-700',
  },
];

export function FeatureGrid() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need, nothing you don't</h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Built for developers and designers who want to ship a great resume without fighting complex tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="rounded-2xl border border-slate-100 p-6 hover:shadow-md hover:border-slate-200 transition-all"
            >
              <div className={`inline-flex p-2.5 rounded-xl mb-4 ${f.color}`}>
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
