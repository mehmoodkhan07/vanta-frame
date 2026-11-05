'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteMediaAssetAction } from '@/lib/actions/adminActions';
import { Trash2, Film, Image as ImageIcon, ExternalLink, Loader2 } from 'lucide-react';
import { formatBytes, formatDate } from '@/lib/utils';

interface MediaAssetGridProps {
  assets: Array<{
    id: string;
    publicId: string;
    secureUrl: string;
    resourceType: string;
    format: string;
    bytes: number;
    altText: string;
    uploadedAt: string | null;
  }>;
}

export function MediaAssetGrid({ assets }: MediaAssetGridProps) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleDelete = async (id: string, altText: string) => {
    if (!confirm(`Delete asset "${altText}"?`)) return;
    setLoadingId(id);
    const res = await deleteMediaAssetAction(id);
    if (!res.success) {
      alert(res.error || 'Failed to delete asset');
    }
    setLoadingId(null);
    router.refresh();
  };

  if (assets.length === 0) {
    return (
      <div className="py-12 text-center bg-[#101728] border border-white/10 rounded-2xl text-slate-500 text-xs">
        No media assets recorded in library.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {assets.map((asset) => (
        <div
          key={asset.id}
          className="group rounded-2xl overflow-hidden bg-[#101728] border border-white/10 flex flex-col justify-between hover:border-[#5878FF]/50 transition-colors"
        >
          {/* Thumbnail preview */}
          <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
            {asset.resourceType === 'video' ? (
              <video
                src={asset.secureUrl}
                className="w-full h-full object-cover"
                muted
                playsInline
                preload="metadata"
              />
            ) : (
              <img
                src={asset.secureUrl}
                alt={asset.altText}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            )}

            {/* Type badge */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono bg-black/70 text-slate-200 border border-white/10 flex items-center space-x-1">
              {asset.resourceType === 'video' ? (
                <>
                  <Film className="w-3 h-3 text-[#35C7D5]" />
                  <span>VIDEO</span>
                </>
              ) : (
                <>
                  <ImageIcon className="w-3 h-3 text-[#5878FF]" />
                  <span>IMG</span>
                </>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="p-4 space-y-3">
            <div>
              <div className="text-xs font-semibold text-white line-clamp-1">{asset.altText}</div>
              <div className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                {asset.publicId}
              </div>
            </div>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
              <span>{formatBytes(asset.bytes)}</span>
              <div className="flex items-center space-x-2">
                <a
                  href={asset.secureUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1 text-slate-400 hover:text-white"
                  title="Open Asset in New Tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => handleDelete(asset.id, asset.altText)}
                  disabled={loadingId === asset.id}
                  className="p-1 text-slate-500 hover:text-red-400 disabled:opacity-50"
                  title="Delete Asset"
                >
                  {loadingId === asset.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
