'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProjectCard } from './ProjectCard';
import { PublicPortfolioProjectDTO } from '@/lib/dal/publicQueries';

interface ExpandableProjectsGridProps {
  projects: PublicPortfolioProjectDTO[];
}

export function ExpandableProjectsGrid({ projects }: ExpandableProjectsGridProps) {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="space-y-6">
      {/* 2 columns on small screens, 2 on tablet, 3 on desktop */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-8">
        {projects.map((project, idx) => {
          const isHiddenOnMobile = !showAll && idx >= 2;

          return (
            <div key={project.id} className={isHiddenOnMobile ? 'hidden sm:block' : 'block'}>
              <ProjectCard project={project} />
            </div>
          );
        })}
      </div>

      {/* "See All Projects" toggle on mobile */}
      {projects.length > 2 && (
        <div className="sm:hidden text-center pt-2">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-colors shadow-lg"
          >
            <span>{showAll ? 'Show Fewer Projects' : `See All ${projects.length} Projects`}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </div>
  );
}

