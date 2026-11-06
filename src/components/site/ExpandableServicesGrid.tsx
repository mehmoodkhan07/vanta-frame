'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ChevronDown, Sparkles } from 'lucide-react';
import {
  Sparkles as SparklesIcon,
  Video,
  UserCheck,
  Home as HomeIcon,
  Layers,
  Film,
} from 'lucide-react';

interface ExpandableServicesGridProps {
  services: Array<{
    id: string;
    name: string;
    slug: string;
    shortDescription: string;
    iconKey?: string;
  }>;
}

export function ExpandableServicesGrid({ services }: ExpandableServicesGridProps) {
  const [showAll, setShowAll] = useState(false);

  const iconMap: Record<string, any> = {
    Sparkles: SparklesIcon,
    Video,
    UserCheck,
    Home: HomeIcon,
    Layers,
    Film,
  };

  return (
    <div className="space-y-6">
      {/* 2 columns on small screens, 2 on tablet, 3 on desktop */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
        {services.map((service, idx) => {
          const Icon = iconMap[service.iconKey || 'Sparkles'] || SparklesIcon;
          const isHiddenOnMobile = !showAll && idx >= 2;

          return (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className={`group p-4 sm:p-8 rounded-2xl sm:rounded-3xl glass-card hover:border-[#8B35FF]/60 transition-all duration-300 flex flex-col justify-between ai-card-3d relative overflow-hidden backdrop-blur-xl ${
                isHiddenOnMobile ? 'hidden sm:flex' : 'flex'
              }`}
            >
              {/* Corner Glow */}
              <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-bl from-[#8B35FF]/20 to-transparent rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />

              <div>
                <div className="w-10 h-10 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#A855F7] group-hover:scale-110 group-hover:bg-gradient-to-tr group-hover:from-[#8B35FF] group-hover:to-[#12BFFF] group-hover:text-white transition-all duration-300 mb-3 sm:mb-6 shadow-md shadow-[#8B35FF]/20">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-sm sm:text-xl font-bold text-white group-hover:text-[#12BFFF] transition-colors mb-1.5 sm:mb-3 line-clamp-2">
                  {service.name}
                </h3>
                <p className="text-[11px] sm:text-sm text-[#AAB2C5] leading-relaxed line-clamp-2 sm:line-clamp-3">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-4 sm:mt-8 pt-2 sm:pt-4 border-t border-white/5 flex items-center justify-between text-[10px] sm:text-xs font-semibold text-[#C084FC] group-hover:text-white transition-colors">
                <span className="truncate">View Workflow</span>
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1.5 transition-transform shrink-0" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* "See All Services" toggle on mobile */}
      {services.length > 2 && (
        <div className="sm:hidden text-center pt-2">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-colors shadow-lg"
          >
            <span>{showAll ? 'Show Fewer Services' : `See All ${services.length} Services`}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </div>
  );
}

