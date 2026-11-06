import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Layers, ShieldCheck, Zap } from 'lucide-react';
import { getPublicServiceBySlug, getPublicProjects } from '@/lib/dal/publicQueries';
import { ProjectCard } from '@/components/site/ProjectCard';
import { ContactForm } from '@/components/site/ContactForm';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: `${service.name} — VantaFrame Creative Studio`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  // Fetch projects related to this category / service
  const relatedProjects = await getPublicProjects({ limit: 3 });

  return (
    <div className="space-y-24 sm:space-y-32 pb-24 ambient-mesh overflow-hidden">
      {/* ------------------------------------------------------------------ */}
      {/* 1. SERVICE HERO                                                    */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative pt-28 pb-16 px-4 sm:px-6 lg:px-8 cyber-grid overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[550px] max-w-[90vw] h-[350px] bg-[#8B35FF]/18 blur-[160px] pointer-events-none rounded-full" />
        <div className="absolute top-40 right-10 w-[500px] max-w-[90vw] h-[400px] bg-[#12BFFF]/16 blur-[150px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto space-y-6 relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center text-xs font-semibold text-[#AAB2C5] hover:text-white transition-colors space-x-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Capabilities</span>
          </Link>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
            {service.name}
          </h1>

          <p className="text-base sm:text-xl text-[#AAB2C5] max-w-3xl leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. DELIVERABLES & AUDIENCE SPECIFICATION                           */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Deliverables */}
          <div className="p-8 sm:p-10 rounded-3xl glass-card-elevated space-y-6">
            <div className="flex items-center space-x-3 text-white font-bold text-lg">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#8B35FF] to-[#6366F1] flex items-center justify-center text-white">
                <Layers className="w-5 h-5" />
              </div>
              <h3>Production Deliverables</h3>
            </div>

            <div className="space-y-4">
              {service.deliverables && service.deliverables.length > 0 ? (
                service.deliverables.map((d: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                    <p className="font-bold text-sm text-white flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#12BFFF]" />
                      <span>{d.title}</span>
                    </p>
                    {d.description && (
                      <p className="text-xs text-[#AAB2C5] pl-3.5 leading-relaxed">{d.description}</p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#AAB2C5]">Standard commercial assets, high-res cuts, and social variants included.</p>
              )}
            </div>
          </div>

          {/* Target Audience */}
          <div className="p-8 sm:p-10 rounded-3xl glass-card-elevated space-y-6">
            <div className="flex items-center space-x-3 text-white font-bold text-lg">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#6366F1] to-[#12BFFF] flex items-center justify-center text-white">
                <Zap className="w-5 h-5" />
              </div>
              <h3>Engineered For</h3>
            </div>

            <div className="space-y-3">
              {service.audience && service.audience.length > 0 ? (
                service.audience.map((a: string, idx: number) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center space-x-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-sm font-semibold text-slate-200">{a}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#AAB2C5]">High-growth e-commerce brands, executive leaders, and architectural brokers.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 3. RELATED PORTFOLIO PROJECTS                                      */}
      {/* ------------------------------------------------------------------ */}
      {relatedProjects.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#A855F7] mb-2">
                Proven Output
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Related Portfolio Projects
              </h2>
            </div>
            <Link
              href="/work"
              className="text-xs font-bold text-[#12BFFF] hover:text-white flex items-center space-x-1"
            >
              <span>Explore All Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 4. INQUIRY FORM EMBED                                              */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 p-8 sm:p-14 rounded-3xl glass-card-elevated border border-white/10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#12BFFF]">
              <Sparkles className="w-3.5 h-3.5 text-[#12BFFF]" />
              <span>Project Kickoff</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Start Your {service.name} Project
            </h2>
            <p className="text-sm text-[#AAB2C5] leading-relaxed">
              Submit your project brief and timeline below. Our creative directing team will prepare a tailored proposal and production roadmap.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ContactForm defaultService={service.slug} />
          </div>
        </div>
      </section>
    </div>
  );
}
