import { getPublicProjects } from '@/lib/dal/publicQueries';
import { ProjectCard } from '@/components/site/ProjectCard';
import Link from 'next/link';
import { Sparkles, Layers } from 'lucide-react';

export const metadata = {
  title: 'Selected Agency Work & Case Studies — VantaFrame Creative Studio',
  description:
    'Browse our complete live portfolio of AI commercials, high-converting product videos, authority creator edits, and architectural property tours.',
};

export const revalidate = 60;

interface WorkPageProps {
  searchParams: Promise<{ type?: string }>;
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const { type } = await searchParams;
  const activeType = type || 'all';

  const projects = await getPublicProjects({
    contentType: activeType === 'all' ? undefined : activeType,
  });

  const categories = [
    { key: 'all', label: 'All Disciplines' },
    { key: 'ai_ad', label: 'AI Commercials' },
    { key: 'product_ad', label: 'Product Ads' },
    { key: 'coach_edit', label: 'Coach & Creator' },
    { key: 'real_estate_tour', label: 'Real Estate & Tours' },
    { key: 'social_creative', label: 'Social Media Creatives' },
    { key: 'general_video', label: 'Video Repurposing' },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-24 ambient-mesh overflow-hidden">
      {/* ------------------------------------------------------------------ */}
      {/* 1. PORTFOLIO HERO                                                  */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative pt-28 pb-12 px-4 sm:px-6 lg:px-8 cyber-grid overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[550px] max-w-[90vw] h-[350px] bg-[#8B35FF]/18 blur-[160px] pointer-events-none rounded-full" />
        <div className="absolute top-40 right-10 w-[500px] max-w-[90vw] h-[400px] bg-[#12BFFF]/16 blur-[150px] pointer-events-none rounded-full" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-semibold text-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-[#12BFFF]" />
            <span>Living Production Archive &bull; Real Database Projects</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
            Selected <span className="text-gradient-purple-blue">Studio Work</span>
          </h1>

          <p className="text-base sm:text-lg text-[#AAB2C5] max-w-2xl mx-auto leading-relaxed">
            Every case study below represents real production output engineered for measurable client ROI, organic retention, and high-ticket lead conversion.
          </p>

          {/* Filter Chips Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((c) => {
              const isActive = activeType === c.key;
              return (
                <Link
                  key={c.key}
                  href={c.key === 'all' ? '/work' : `/work?type=${c.key}`}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? 'btn-gradient-primary text-white shadow-lg'
                      : 'glass-card text-[#AAB2C5] hover:text-white hover:border-white/20'
                  }`}
                >
                  {c.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. DYNAMIC WORK GRID                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {projects.length === 0 ? (
          <div className="p-16 rounded-3xl glass-card text-center space-y-3">
            <Layers className="w-10 h-10 text-slate-500 mx-auto" />
            <h3 className="text-lg font-bold text-white">No Projects Found In This Category</h3>
            <p className="text-xs text-[#AAB2C5]">
              New case studies are being published regularly by our studio production team.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
