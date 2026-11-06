import Link from 'next/link';
import { Sparkles, ShieldCheck, Target, Award, ArrowRight, Zap, Cpu, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'About VantaFrame Creative Studio — AI & Cinematic Advertising',
  description:
    'Learn about our philosophy, hybrid creative model, and commitment to delivering measured growth through cutting-edge visual craft.',
};

export default function AboutPage() {
  return (
    <div className="space-y-24 sm:space-y-32 pb-24 ambient-mesh overflow-hidden">
      {/* ------------------------------------------------------------------ */}
      {/* 1. HERO SECTION                                                    */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative pt-28 pb-16 px-4 sm:px-6 lg:px-8 cyber-grid overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[550px] max-w-[90vw] h-[350px] bg-[#8B35FF]/18 blur-[160px] pointer-events-none rounded-full" />
        <div className="absolute top-40 right-10 w-[500px] max-w-[90vw] h-[400px] bg-[#12BFFF]/16 blur-[150px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto space-y-8 relative z-10 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-semibold text-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-[#12BFFF]" />
            <span>Studio Philosophy &amp; Architecture</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08]">
            Where Generative AI Meets <br />
            <span className="text-gradient-purple-blue">High-Craft Cinematography</span>
          </h1>

          <p className="text-base sm:text-xl text-[#AAB2C5] max-w-3xl leading-relaxed">
            VantaFrame was founded to solve a critical dilemma facing modern brands: traditional commercial production is too slow and prohibitively expensive, while generic AI tools look synthetic and cheap.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. CORE PILLARS GRID                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 sm:p-10 rounded-3xl glass-card space-y-5 ai-card-3d relative overflow-hidden">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-[#8B35FF] to-[#6366F1] flex items-center justify-center text-white shadow-lg shadow-[#8B35FF]/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Hybrid Neural Model</h3>
            <p className="text-sm text-[#AAB2C5] leading-relaxed">
              We leverage diffusion neural engines for concept iteration and impossible spatial physics, married with human creative directors, colorists, and Hollywood sound designers.
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl glass-card space-y-5 ai-card-3d relative overflow-hidden">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-[#6366F1] to-[#12BFFF] flex items-center justify-center text-white shadow-lg shadow-[#12BFFF]/30">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Conversion Focus</h3>
            <p className="text-sm text-[#AAB2C5] leading-relaxed">
              Every frame, kinetic hook, and typography treatment is systematically engineered for retention, psychological engagement, and direct customer acquisition.
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl glass-card space-y-5 ai-card-3d relative overflow-hidden">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-[#12BFFF] to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-emerald-400/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Commercial IP Safety</h3>
            <p className="text-sm text-[#AAB2C5] leading-relaxed">
              All neural assets are synthesized with enterprise commercially-cleared generative tools and vetted for complete copyright and legal indemnity.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 3. MANIFESTO CARD                                                  */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl glass-card-elevated border border-white/10 relative overflow-hidden">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#12BFFF]">
              <Cpu className="w-3.5 h-3.5 text-[#12BFFF]" />
              <span>Studio Manifesto</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              We Don&apos;t Make Noise. <br />
              <span className="text-gradient-purple-blue">We Build Visual Authority.</span>
            </h2>
            <p className="text-base text-[#AAB2C5] leading-relaxed">
              In a digital ecosystem flooded with 5-second attention spans, the only visual content that succeeds is content that respects the viewer&apos;s intelligence while captivating their senses.
            </p>
            <div className="pt-4 flex flex-wrap gap-6 text-sm text-slate-300">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero Templated Presets</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#12BFFF]" />
                <span>Cinema Color Grading</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#A855F7]" />
                <span>Custom Haptic Sound FX</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 4. CALL TO ACTION                                                  */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Ready to Elevate Your Brand&apos;s Creative?
        </h2>
        <p className="text-base text-[#AAB2C5] max-w-xl mx-auto leading-relaxed">
          Connect with our creative producers to discuss your commercial campaign or creator editing pipeline.
        </p>
        <div className="flex justify-center">
          <Link
            href="/contact"
            className="px-8 py-4 rounded-full text-sm font-bold text-white btn-gradient-primary flex items-center space-x-2 shadow-2xl hover:scale-105 transition-all"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
