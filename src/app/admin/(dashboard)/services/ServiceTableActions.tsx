'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Globe, Trash2, Loader2 } from 'lucide-react';
import { deleteServiceAction } from '@/lib/actions/adminActions';

interface ServiceTableActionsProps {
  id: string;
  slug: string;
  status: string;
}

export function ServiceTableActions({ id, slug, status }: ServiceTableActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to soft-delete this service?')) return;
    setLoading(true);
    await deleteServiceAction(id);
    setLoading(false);
    router.refresh();
  };

  return (
    <div className="flex items-center justify-end space-x-2">
      {status === 'published' && (
        <Link
          href={`/services/${slug}`}
          target="_blank"
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          title="Open Public Service Page"
        >
          <Globe className="w-3.5 h-3.5" />
        </Link>
      )}

      <button
        onClick={handleDelete}
        disabled={loading}
        className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-500 hover:text-red-400 border border-white/5 transition-colors disabled:opacity-50"
        title="Delete Service"
      >
        {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}
