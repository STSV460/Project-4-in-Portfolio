import Link from "next/link";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { TemplateShowcase } from "@/components/landing/TemplateShowcase";
import { Button } from "@/components/ui/button";
import { FileText, ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-violet-600 rounded-lg flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-lg">ResumeForge</span>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/ai-tailor">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20 gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> AI Tailor
            </Button>
          </Link>
          <Link href="/builder">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20 gap-1.5"
            >
              Builder <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </nav>

      <HeroSection />
      <FeatureGrid />
      <TemplateShowcase />

      {/* Footer CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-violet-600 text-white py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to build your resume?</h2>
        <p className="text-blue-100 mb-8 max-w-md mx-auto">
          No sign up. No cost. No limit. Start in seconds.
        </p>
        <Link href="/builder">
          <Button
            size="lg"
            className="bg-white text-blue-700 hover:bg-blue-50 gap-2 shadow-xl font-semibold"
          >
            Start for free <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </section>

      <footer className="bg-slate-900 text-slate-400 text-sm py-8 text-center">
        <p>ResumeForge — Built with Next.js &amp; Tailwind CSS</p>
      </footer>
    </div>
  );
}
