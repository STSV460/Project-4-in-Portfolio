'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
});

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 text-white pt-24 pb-32">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-8">
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          <span>Free · No Account Required · Instant PDF</span>
        </motion.div>

        <motion.h1 {...fadeUp(0.1)} className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]">
          Build a
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent"> standout resume</span>
          <br />in minutes
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className="text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Professional templates, real-time preview, drag-and-drop sections, and one-click PDF export.
          Everything saved in your browser — no sign up, no cloud, no friction.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/builder">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white shadow-xl shadow-blue-900/40 gap-2 text-base px-8"
            >
              Start Building Free <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>

        <motion.div {...fadeUp(0.4)} className="flex items-center justify-center gap-12 mt-16 text-sm text-slate-400">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">3</p>
            <p>Templates</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <p className="text-2xl font-bold text-white">12</p>
            <p>Color Themes</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <p className="text-2xl font-bold text-white">100%</p>
            <p>Free & Private</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
