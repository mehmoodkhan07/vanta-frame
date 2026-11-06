import Link from 'next/link';
import { ArrowRight, Sparkles, Video, UserCheck, Home as HomeIcon, Layers, Film, CheckCircle2, ChevronRight } from 'lucide-react';
import { getPublicServices } from '@/lib/dal/publicQueries';

export const metadata = {
  title: 'Agency Capabilities & Services — VantaFrame Creative Studio',
  description:
    'Explore our six core creative services: AI Ad Creative, Product Commercials, Coach Video Repurposing, Real Estate Tours, and Social Ad Creatives.',
};

export const revalidate = 60;

export default async function ServicesPage() {
  const services = await getPublicServices();

  const serviceIconMap: Record<string, any> = {
    Sparkles,
    Video,
    UserCheck,
    Home: HomeIcon,
    Layers,
    Film,
  };

  return (
    <div className="space-y-24 sm:space-y-32 pb-24 ambient-mesh overflow-hidden">
      {/* ------------------------------------------------------------------ */}
      {/* 1. HERO HEADER                                                     */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative pt-28 pb-16 px-4 sm:px-6 lg:px-8 cyber-grid overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[550px] max-w-[90vw] h-[350px] bg-[#8B35FF]/18 blur-[160px] pointer-events-none rounded-full" />
        <div className="absolute top-40 right-10 w-[500px] max-w-[90vw] h-[400px] bg-[#12BFFF]/16 blur-[150px] pointer-events-none rounded-full" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-semibold text-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-[#12BFFF]" />
            <span>Full-Spectrum Production Capabilities</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
            Creative Disciplines Built for <br />
            <span className="text-gradient-purple-blue">Modern High-Growth Brands</span>
          </h1>

          <p className="text-base sm:text-lg text-[#AAB2C5] max-w-2xl mx-auto leading-relaxed">
            From generative neural commercials and high-converting paid social ad suites to authority-commanding creator video repurposing and cinematic property walkthroughs.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. SERVICES EXPANDED GRID                                          */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => {
            const Icon = serviceIconMap[s.iconKey || 'Sparkles'] || Sparkles;
            return (
              <div
                key={s.id}
                className="p-8 sm:p-9 rounded-3xl glass-card hover:border-[#8B35FF]/60 transition-all duration-300 flex flex-col justify-between ai-card-3d relative overflow-hidden backdrop-blur-xl shadow-xl"
              >
                {/* Corner Gradient Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#8B35FF]/20 to-transparent rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />

                <div className="space-y-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#8B35FF] to-[#12BFFF] flex items-center justify-center text-white shadow-lg shadow-[#8B35FF]/30">
                    <Icon className="w-7 h-7" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{s.name}</h3>
                    <p className="text-sm text-[#AAB2C5] leading-relaxed">
                      {s.shortDescription}
                    </p>
                  </div>

                  {s.deliverables && s.deliverables.length > 0 && (
                    <div className="space-y-2.5 pt-4 border-t border-white/5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                        Typical Deliverables:
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#AAB2C5]">
                        {s.deliverables.slice(0, 3).map((d: any, idx: number) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#12BFFF]" />
                            <span>{d.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-8 mt-6 border-t border-white/5">
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex items-center space-x-2 text-xs font-bold text-[#12BFFF] hover:text-white transition-colors"
                  >
                    <span>View Full Service Scope</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 3. CTA CARD                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="p-8 sm:p-14 rounded-3xl glass-card-elevated border border-white/10 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Need a Custom Agency Retainer?
          </h2>
          <p className="text-base text-[#AAB2C5] max-w-xl mx-auto leading-relaxed">
            We partner with premier brands, high-performing creators, and luxury brokerage groups on dedicated monthly creative pipelines.
          </p>
          <div className="flex justify-center pt-2">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full text-sm font-bold text-white btn-gradient-primary flex items-center space-x-2 shadow-2xl hover:scale-105 transition-all"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
