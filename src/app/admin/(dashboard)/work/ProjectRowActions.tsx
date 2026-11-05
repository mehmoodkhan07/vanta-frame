'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  toggleProjectPublishAction,
  toggleProjectFeaturedAction,
  deleteProjectAction,
} from '@/lib/actions/adminActions';
import { Eye, Edit3, Star, Trash2, Globe, Check, Loader2 } from 'lucide-react';

interface ProjectRowActionsProps {
  id: string;
  slug: string;
  status: string;
  isFeatured: boolean;
}

export function ProjectRowActions({ id, slug, status, isFeatured }: ProjectRowActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleTogglePublish = async () => {
    setLoading(true);
    await toggleProjectPublishAction(id);
    setLoading(false);
    router.refresh();
  };

  const handleToggleFeatured = async () => {
    setLoading(true);
    await toggleProjectFeaturedAction(id);
    setLoading(false);
    router.refresh();
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this project from the database?')) {
      return;
    }
    setLoading(true);
    await deleteProjectAction(id);
    setLoading(false);
    router.refresh();
  };

  return (
    <div className="flex items-center justify-end space-x-2">
      {/* View Public Page */}
      {status === 'published' && (
        <Link
          href={`/work/${slug}`}
          target="_blank"
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          title="View Live Public Page"
        >
          <Globe className="w-3.5 h-3.5" />
        </Link>
      )}

      {/* Edit button */}
      <Link
        href={`/admin/work/${id}/edit`}
        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
        title="Edit Project"
      >
        <Edit3 className="w-3.5 h-3.5" />
      </Link>

      {/* Feature Toggle */}
      <button
        onClick={handleToggleFeatured}
        disabled={loading}
        className={`p-1.5 rounded-lg border transition-colors ${
          isFeatured
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
            : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-200'
        }`}
        title={isFeatured ? 'Unfeature from Homepage' : 'Feature on Homepage'}
      >
        <Star className="w-3.5 h-3.5" />
      </button>

      {/* Publish / Unpublish Toggle */}
      <button
        onClick={handleTogglePublish}
        disabled={loading}
        className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors ${
          status === 'published'
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20'
            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'
        }`}
      >
        {status === 'published' ? 'Unpublish' : 'Publish'}
      </button>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        disabled={loading}
        className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 border border-white/5 transition-colors"
        title="Delete Project"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
