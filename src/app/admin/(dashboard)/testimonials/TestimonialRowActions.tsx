'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteTestimonialAction } from '@/lib/actions/adminActions';
import { Trash2, Loader2 } from 'lucide-react';

export function TestimonialRowActions({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to remove this client testimonial?')) return;
    setLoading(true);
    await deleteTestimonialAction(id);
    setLoading(false);
    router.refresh();
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-500 hover:text-red-400 border border-white/5 transition-colors disabled:opacity-50"
      title="Delete Testimonial"
    >
      {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
    </button>
  );
}
