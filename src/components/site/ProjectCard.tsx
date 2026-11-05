import Link from 'next/link';
import { Play, ArrowUpRight } from 'lucide-react';
import { PublicPortfolioProjectDTO } from '@/lib/dal/publicQueries';

interface ProjectCardProps {
  project: PublicPortfolioProjectDTO;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const thumbnail =
    project.posterMedia?.secureUrl ||
    project.mediaItems?.[0]?.asset?.secureUrl ||
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80';

  const isVideo =
    project.mediaItems?.some((m) => m.asset?.resourceType === 'video') ||
    project.contentType.includes('ad') ||
    project.contentType.includes('tour') ||
    project.contentType.includes('video') ||
    project.contentType.includes('edit');

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group relative flex flex-col rounded-3xl overflow-hidden glass-card hover:border-[#8B35FF]/60 transition-all duration-300 ai-card-3d shadow-xl"
    >
      {/* Thumbnail Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
        <img
          src={thumbnail}
          alt={project.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-95"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050711] via-transparent to-transparent opacity-90" />

        {/* Video Icon Badge */}
        {isVideo && (
          <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:bg-[#8B35FF] group-hover:border-[#8B35FF] transition-all duration-300 shadow-lg">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
        )}

        {/* Category Pill */}
        <div className="absolute top-3.5 left-3.5">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-[#E9D5FF] border border-white/15">
            {project.categoryNames?.[0] || 'Featured'}
          </span>
        </div>

        {/* Verified Result Highlight (e.g. 4.8x ROAS) */}
        {project.results && project.results[0] && (
          <div className="absolute bottom-3 left-3.5">
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black bg-[#12BFFF]/90 text-[#050711] backdrop-blur-md shadow-md">
              {project.results[0].label}: {project.results[0].value}
            </span>
          </div>
        )}
      </div>

      {/* Content Container */}
      <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-semibold text-[#A855F7]">
              {project.clientDisplayName || 'Studio Production'}
            </span>
            <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>

          <h3 className="text-lg font-bold text-white group-hover:text-[#12BFFF] transition-colors line-clamp-1">
            {project.title}
          </h3>

          <p className="text-xs text-[#AAB2C5] line-clamp-2 mt-2 leading-relaxed">
            {project.excerpt}
          </p>
        </div>

        {/* Platform tags */}
        {project.platformTags && project.platformTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
            {project.platformTags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-300 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
