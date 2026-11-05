'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateProjectAction } from '@/lib/actions/adminActions';
import { slugify } from '@/lib/utils';
import { Loader2, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface EditProjectFormProps {
  project: {
    id: string;
    title: string;
    slug: string;
    excerpt?: string;
    description?: string;
    contentType: string;
    categoryIds: string[];
    industryIds: string[];
    serviceIds: string[];
    posterMediaId?: string | null;
    clientDisplayName?: string;
    isClientApproved: boolean;
    isFeatured: boolean;
    status: string;
    platformTags: string[];
    deliverables: string[];
    resultLabel?: string;
    resultValue?: string;
  };
  categories: Array<{ id: string; name: string }>;
  industries: Array<{ id: string; name: string }>;
  services: Array<{ id: string; name: string }>;
  media: Array<{ id: string; url: string; altText: string }>;
}

export function EditProjectForm({ project, categories, industries, services, media }: EditProjectFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: project.title,
    slug: project.slug,
    excerpt: project.excerpt || '',
    description: project.description || '',
    contentType: project.contentType,
    categoryIds: project.categoryIds,
    industryIds: project.industryIds,
    serviceIds: project.serviceIds,
    posterMediaId: project.posterMediaId || null,
    clientDisplayName: project.clientDisplayName || '',
    isClientApproved: project.isClientApproved,
    isFeatured: project.isFeatured,
    status: project.status,
    platformTags: (project.platformTags || []).join(', '),
    deliverables: (project.deliverables || []).join(', '),
    resultLabel: project.resultLabel || '',
    resultValue: project.resultValue || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      title: formData.title,
      slug: formData.slug,
      excerpt: formData.excerpt,
      description: formData.description,
      contentType: formData.contentType,
      categoryIds: formData.categoryIds,
      industryIds: formData.industryIds,
      serviceIds: formData.serviceIds,
      posterMediaId: formData.posterMediaId || undefined,
      mediaItems: formData.posterMediaId
        ? [
            {
              mediaAssetId: formData.posterMediaId,
              role: 'hero' as const,
              aspectRatio: '16:9' as const,
              sortOrder: 1,
            },
          ]
        : [],
      clientDisplayName: formData.clientDisplayName || undefined,
      isClientApproved: formData.isClientApproved,
      isFeatured: formData.isFeatured,
      status: formData.status,
      platformTags: formData.platformTags.split(',').map((s) => s.trim()).filter(Boolean),
      deliverables: formData.deliverables.split(',').map((s) => s.trim()).filter(Boolean),
      results: formData.resultLabel && formData.resultValue
        ? [{ label: formData.resultLabel, value: formData.resultValue }]
        : [],
      seo: {
        title: `${formData.title} | VantaFrame`,
        description: formData.excerpt,
      },
    };

    const res = await updateProjectAction(project.id, payload);
    if (!res.success) {
      setError(res.error || 'Failed to update project');
      setLoading(false);
      return;
    }

    router.push('/admin/work');
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Basic Info */}
      <div className="bg-[#141C2E] border border-white/5 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">Project Overview</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              URL Slug *
            </label>
            <input
              type="text"
              required
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: slugify(e.target.value) })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Brief Excerpt / Hook
          </label>
          <input
            type="text"
            value={formData.excerpt}
            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
            className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Detailed Case Study / Description
          </label>
          <textarea
            rows={5}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
          />
        </div>
      </div>

      {/* Classification */}
      <div className="bg-[#141C2E] border border-white/5 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">Classification & Media</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Content Type *
            </label>
            <select
              value={formData.contentType}
              onChange={(e) => setFormData({ ...formData, contentType: e.target.value })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            >
              <option value="ai_ad">AI Advertisement Commercial</option>
              <option value="product_ad">Product Advertisement Video</option>
              <option value="coach_edit">Coach & Consultant Video</option>
              <option value="real_estate_tour">Real Estate Property Tour</option>
              <option value="social_creative">Social Media Creative Post</option>
              <option value="general_video">Cinematic Video Production</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Primary Media Asset (Hero/Poster)
            </label>
            <select
              value={formData.posterMediaId || ''}
              onChange={(e) => setFormData({ ...formData, posterMediaId: e.target.value || null })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            >
              <option value="">No media asset selected</option>
              {media.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.altText || m.id}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Portfolio Category
            </label>
            <select
              value={formData.categoryIds[0] || ''}
              onChange={(e) => setFormData({ ...formData, categoryIds: e.target.value ? [e.target.value] : [] })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Industry Vertical
            </label>
            <select
              value={formData.industryIds[0] || ''}
              onChange={(e) => setFormData({ ...formData, industryIds: e.target.value ? [e.target.value] : [] })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            >
              <option value="">Select Industry</option>
              {industries.map((ind) => (
                <option key={ind.id} value={ind.id}>
                  {ind.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Linked Service
            </label>
            <select
              value={formData.serviceIds[0] || ''}
              onChange={(e) => setFormData({ ...formData, serviceIds: e.target.value ? [e.target.value] : [] })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            >
              <option value="">Select Service</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Deliverables & Metrics */}
      <div className="bg-[#141C2E] border border-white/5 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">Client & Performance</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Client Display Name
            </label>
            <input
              type="text"
              value={formData.clientDisplayName}
              onChange={(e) => setFormData({ ...formData, clientDisplayName: e.target.value })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Platform Tags (comma separated)
            </label>
            <input
              type="text"
              value={formData.platformTags}
              onChange={(e) => setFormData({ ...formData, platformTags: e.target.value })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Deliverables (comma separated)
          </label>
          <input
            type="text"
            value={formData.deliverables}
            onChange={(e) => setFormData({ ...formData, deliverables: e.target.value })}
            className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Key Metric Label (Optional)
            </label>
            <input
              type="text"
              value={formData.resultLabel}
              onChange={(e) => setFormData({ ...formData, resultLabel: e.target.value })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Key Metric Value (Optional)
            </label>
            <input
              type="text"
              value={formData.resultValue}
              onChange={(e) => setFormData({ ...formData, resultValue: e.target.value })}
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
            />
          </div>
        </div>
      </div>

      {/* Visibility & Publishing */}
      <div className="bg-[#141C2E] border border-white/5 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">Publishing Status</h2>

        <div className="flex flex-wrap items-center gap-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isFeatured}
              onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              className="w-4 h-4 rounded text-[#5878FF] focus:ring-[#5878FF] bg-[#0B1020] border-white/20"
            />
            <span className="text-sm font-medium text-slate-200">Feature on Homepage</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isClientApproved}
              onChange={(e) => setFormData({ ...formData, isClientApproved: e.target.checked })}
              className="w-4 h-4 rounded text-[#5878FF] focus:ring-[#5878FF] bg-[#0B1020] border-white/20"
            />
            <span className="text-sm font-medium text-slate-200">Client Approved for Showcase</span>
          </label>
        </div>

        <div className="max-w-xs">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            className="w-full bg-[#0B1020] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#5878FF]"
          >
            <option value="published">Published (Live on Public Site)</option>
            <option value="draft">Draft (Admin Only)</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-white/10">
        <Link
          href="/admin/work"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Cancel & Back to Work
        </Link>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#5878FF] to-[#35C7D5] text-white font-semibold text-sm hover:shadow-lg hover:shadow-[#5878FF]/25 transition-all disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Saving Changes...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" /> Update Project
            </>
          )}
        </button>
      </div>
    </form>
  );
}

