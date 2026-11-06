'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Globe, Trash2, Edit3, Loader2, X, Check } from 'lucide-react';
import { deleteServiceAction, updateServiceAction } from '@/lib/actions/adminActions';

interface ServiceTableActionsProps {
  id: string;
  service: {
    id: string;
    name: string;
    slug: string;
    shortDescription: string;
    description: string;
    status: 'draft' | 'published' | 'archived';
    sortOrder: number;
    iconKey?: string;
  };
}

export function ServiceTableActions({ id, service }: ServiceTableActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({
    name: service.name,
    slug: service.slug,
    shortDescription: service.shortDescription,
    description: service.description,
    status: service.status,
    sortOrder: service.sortOrder || 1,
    iconKey: service.iconKey || 'Sparkles',
  });
  const [errorMsg, setErrorMsg] = useState('');

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete "${service.name}"?`)) return;
    setLoading(true);
    await deleteServiceAction(id);
    setLoading(false);
    router.refresh();
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const res = await updateServiceAction(id, formData);
    setLoading(false);

    if (res.success) {
      setShowEditModal(false);
      router.refresh();
    } else {
      setErrorMsg(res.error || 'Failed to update service');
    }
  };

  return (
    <>
      <div className="flex items-center justify-end space-x-2">
        {service.status === 'published' && (
          <Link
            href={`/services/${service.slug}`}
            target="_blank"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            title="Open Public Service Page"
          >
            <Globe className="w-3.5 h-3.5" />
          </Link>
        )}

        <button
          onClick={() => setShowEditModal(true)}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-[#8B35FF]/20 text-slate-300 hover:text-[#C084FC] border border-white/5 transition-colors cursor-pointer"
          title="Edit Service"
        >
          <Edit3 className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={handleDelete}
          disabled={loading}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-500 hover:text-red-400 border border-white/5 transition-colors disabled:opacity-50 cursor-pointer"
          title="Delete Service"
        >
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Edit Service Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#090D1C] rounded-3xl border border-white/20 shadow-2xl p-6 sm:p-8 space-y-5 text-left max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">Edit Studio Service</h3>
                <p className="text-xs text-slate-400">Modify service copy, slug, and publication status</p>
              </div>
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Service Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Route Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white font-mono focus:outline-none focus:border-[#8B35FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Full Overview Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl btn-gradient-primary text-white text-xs font-bold flex items-center gap-1.5 shadow-lg disabled:opacity-50"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
