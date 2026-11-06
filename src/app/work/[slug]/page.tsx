import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Play, Calendar, User, Tag, Sparkles, TrendingUp } from 'lucide-react';
import { getPublicProjectBySlug } from '@/lib/dal/publicQueries';
import { ContactForm } from '@/components/site/ContactForm';
import { formatDate } from '@/lib/utils';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} — VantaFrame Creative Studio`,
    description: project.excerpt,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const heroAsset =
    project.mediaItems?.find((m) => m.role === 'hero')?.asset ||
    project.posterMedia ||
    project.mediaItems?.[0]?.asset;

  return (
    <div className="space-y-20 sm:space-y-28 pb-24 ambient-mesh overflow-hidden">
      {/* ------------------------------------------------------------------ */}
      {/* 1. PROJECT HEADER                                                  */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative pt-28 pb-12 px-4 sm:px-6 lg:px-8 cyber-grid overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[550px] max-w-[90vw] h-[350px] bg-[#8B35FF]/18 blur-[160px] pointer-events-none rounded-full" />
        <div className="absolute top-40 right-10 w-[500px] max-w-[90vw] h-[400px] bg-[#12BFFF]/16 blur-[150px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto space-y-6 relative z-10">
          <Link
            href="/work"
            className="inline-flex items-center text-xs font-semibold text-[#AAB2C5] hover:text-white transition-colors space-x-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Work</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#8B35FF]/20 border border-[#8B35FF]/30 text-[#E9D5FF]">
              {project.categoryNames?.[0] || 'Commercial'}
            </span>
            {project.clientDisplayName && (
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/5 text-slate-300 border border-white/10">
                Client: {project.clientDisplayName}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
            {project.title}
          </h1>

          <p className="text-base sm:text-xl text-[#AAB2C5] max-w-3xl leading-relaxed">
            {project.excerpt}
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. CINEMATIC HERO MEDIA EMBED                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden glass-card-elevated border border-white/20 shadow-2xl group">
          {heroAsset ? (
            <img
              src={heroAsset.secureUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#080D1C] flex items-center justify-center text-slate-500">
              Media asset preview
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#050711] via-transparent to-transparent opacity-70" />

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-2xl">
              <Play className="w-6 h-6 text-white fill-white ml-0.5" />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 3. CASE STUDY SPECIFICATIONS & METRICS                             */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Case Description */}
          <div className="md:col-span-2 p-8 sm:p-10 rounded-3xl glass-card space-y-6">
            <h3 className="text-xl font-bold text-white">Production Scope &amp; Creative Strategy</h3>
            <div className="text-sm text-[#AAB2C5] leading-relaxed whitespace-pre-wrap space-y-4">
              {project.description || project.excerpt}
            </div>

            {project.deliverables && project.deliverables.length > 0 && (
              <div className="pt-6 border-t border-white/10 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Shipped Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.deliverables.map((d: string, idx: number) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Metrics & Performance Sidebar */}
          <div className="p-8 rounded-3xl glass-card-elevated space-y-6 h-fit">
            <div className="flex items-center space-x-2 text-white font-bold text-base">
              <TrendingUp className="w-4 h-4 text-[#12BFFF]" />
              <h4>Verified Campaign Lift</h4>
            </div>

            {project.results && project.results.length > 0 ? (
              <div className="space-y-4">
                {project.results.map((r: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                    <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-[#12BFFF]">
                      {r.value}
                    </p>
                    <p className="text-xs font-semibold text-slate-300">{r.label}</p>
                    {r.evidenceNote && (
                      <p className="text-[10px] text-slate-500 pt-1 border-t border-white/5">{r.evidenceNote}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#AAB2C5]">
                High-converting visual production optimized for platform retention and audience engagement.
              </p>
            )}

            {project.platformTags && project.platformTags.length > 0 && (
              <div className="pt-4 border-t border-white/10 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Target Distribution
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.platformTags.map((tag: string, idx: number) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-slate-200 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 4. INQUIRY SECTION                                                 */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 p-8 sm:p-14 rounded-3xl glass-card-elevated border border-white/10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Commission Similar Work
            </h2>
            <p className="text-sm text-[#AAB2C5] leading-relaxed">
              Interested in a campaign with similar production quality, 3D macro simulation, or authority video formatting?
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
