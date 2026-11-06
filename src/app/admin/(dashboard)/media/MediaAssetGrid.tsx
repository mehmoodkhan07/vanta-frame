'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteMediaAssetAction } from '@/lib/actions/adminActions';
import { Trash2, Film, Image as ImageIcon, ExternalLink, Loader2, Play, X } from 'lucide-react';
import { formatBytes, formatDate } from '@/lib/utils';

interface MediaAssetGridProps {
  assets: Array<{
    id: string;
    publicId: string;
    secureUrl: string;
    posterUrl?: string | null;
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
  const [activePlaybackUrl, setActivePlaybackUrl] = useState<string | null>(null);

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

  const getThumbnail = (asset: any) => {
    if (asset.posterUrl) return asset.posterUrl;
    if (asset.resourceType === 'image') return asset.secureUrl;

    // YouTube thumbnail fallback
    const ytMatch = asset.secureUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (ytMatch && ytMatch[1]) {
      return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
    }

    // Google Drive thumbnail fallback
    const gdriveMatch = asset.secureUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || asset.secureUrl.match(/id=([a-zA-Z0-9_-]+)/);
    if (gdriveMatch && gdriveMatch[1]) {
      return `https://drive.google.com/thumbnail?id=${gdriveMatch[1]}&sz=w800`;
    }

    return 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80';
  };

  if (assets.length === 0) {
    return (
      <div className="py-12 text-center bg-[#101728] border border-white/10 rounded-2xl text-slate-500 text-xs">
        No media assets recorded in library.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {assets.map((asset) => {
          const thumbnail = getThumbnail(asset);
          const isEmbedVideo = asset.secureUrl.includes('youtube.com') || asset.secureUrl.includes('drive.google.com');

          return (
            <div
              key={asset.id}
              className="group rounded-2xl overflow-hidden bg-[#101728] border border-white/10 flex flex-col justify-between hover:border-[#8B35FF]/60 transition-all shadow-xl"
            >
              {/* Media Thumbnail Container with Video Player Trigger */}
              <div
                onClick={() => {
                  if (asset.resourceType === 'video') {
                    setActivePlaybackUrl(asset.secureUrl);
                  }
                }}
                className={`relative aspect-video w-full bg-slate-950 overflow-hidden ${
                  asset.resourceType === 'video' ? 'cursor-pointer' : ''
                }`}
              >
                <img
                  src={thumbnail}
                  alt={asset.altText}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#050711] via-transparent to-transparent opacity-80" />

                {/* Video Play Overlay */}
                {asset.resourceType === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-[#8B35FF] transition-all shadow-xl">
                      <Play className="w-4 h-4 fill-white ml-0.5" />
                    </div>
                  </div>
                )}

                {/* Type badge */}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono bg-black/80 text-white border border-white/10 flex items-center space-x-1">
                  {asset.resourceType === 'video' ? (
                    <>
                      <Film className="w-3 h-3 text-[#12BFFF]" />
                      <span>VIDEO</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-3 h-3 text-[#8B35FF]" />
                      <span>IMAGE</span>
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
          );
        })}
      </div>

      {/* Fullscreen Video Modal Previewer */}
      {activePlaybackUrl && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-[#090D1C] rounded-3xl overflow-hidden border border-white/20 shadow-2xl p-2 sm:p-4">
            <button
              onClick={() => setActivePlaybackUrl(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black mt-2">
              {activePlaybackUrl.includes('youtube.com/embed') || activePlaybackUrl.includes('drive.google.com') ? (
                <iframe
                  src={activePlaybackUrl}
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                />
              ) : (
                <video
                  src={activePlaybackUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
