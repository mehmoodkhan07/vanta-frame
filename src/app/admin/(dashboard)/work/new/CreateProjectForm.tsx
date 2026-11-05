'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createProjectAction } from '@/lib/actions/adminActions';
import { slugify } from '@/lib/utils';
import { Loader2, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface CreateProjectFormProps {
  categories: Array<{ id: string; name: string }>;
  industries: Array<{ id: string; name: string }>;
  services: Array<{ id: string; name: string }>;
  media: Array<{ id: string; url: string; altText: string }>;
}

export function CreateProjectForm({ categories, industries, services, media }: CreateProjectFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    description: '',
    contentType: 'ai_ad',
    categoryIds: categories[0]?.id ? [categories[0].id] : [],
    industryIds: industries[0]?.id ? [industries[0].id] : [],
    serviceIds: services[0]?.id ? [services[0].id] : [],
    posterMediaId: media[0]?.id || null,
    clientDisplayName: '',
    isClientApproved: true,
    isFeatured: true,
    status: 'published',
    platformTags: 'Meta Ads, YouTube, TikTok',
    deliverables: '1x Master Commercial, 3x Hook Cutdowns',
    resultLabel: 'ROAS',
    resultValue: '5.2x',
  });

  const handleTitleChange = (val: string) => {
    setFormData((prev) => ({
      ...prev,
      title: val,
      slug: slugify(val),
    }));
  };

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

    const res = await createProjectAction(payload);
    if (!res.success) {
      setError(res.error || 'Failed to create project');
      setLoading(false);
      return;
    }

    router.push('/admin/work');
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-[#101728] border border-white/10 rounded-2xl p-6 sm:p-8">
      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Project Title *
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="e.g. Apex Timepiece AI Launch Commercial"
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            URL Slug (auto-generated) *
          </label>
          <input
            type="text"
            required
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Discipline Type *
          </label>
          <select
            value={formData.contentType}
            onChange={(e) => setFormData({ ...formData, contentType: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          >
            <option value="ai_ad">AI Commercial (ai_ad)</option>
            <option value="product_ad">Product Video (product_ad)</option>
            <option value="coach_edit">Coach & Consultant Edit (coach_edit)</option>
            <option value="real_estate_tour">Real Estate / Home Tour (real_estate_tour)</option>
            <option value="social_creative">Social Media Creative (social_creative)</option>
            <option value="general_video">Video Editing & Repurposing (general_video)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Publish Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          >
            <option value="published">Published (Live to public)</option>
            <option value="draft">Draft (Private in CMS)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Poster Media Asset
          </label>
          <select
            value={formData.posterMediaId || ''}
            onChange={(e) => setFormData({ ...formData, posterMediaId: e.target.value || null })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          >
            {media.map((m) => (
              <option key={m.id} value={m.id}>
                {m.altText || m.id}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
          Project Excerpt / Summary (max 240 chars) *
        </label>
        <textarea
          required
          rows={2}
          maxLength={240}
          value={formData.excerpt}
          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
          placeholder="Brief summary of creative angle and key performance results..."
          className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF] resize-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
          Full Case Study Narrative & Details *
        </label>
        <textarea
          rows={5}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Describe background context, creative execution, generative tools, and client impact..."
          className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Deliverables (comma-separated)
          </label>
          <input
            type="text"
            value={formData.deliverables}
            onChange={(e) => setFormData({ ...formData, deliverables: e.target.value })}
            placeholder="1x 60s Commercial, 3x Hook Cuts"
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Distribution Channels (comma-separated)
          </label>
          <input
            type="text"
            value={formData.platformTags}
            onChange={(e) => setFormData({ ...formData, platformTags: e.target.value })}
            placeholder="Meta Ads, TikTok, YouTube"
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Client Name
          </label>
          <input
            type="text"
            value={formData.clientDisplayName}
            onChange={(e) => setFormData({ ...formData, clientDisplayName: e.target.value })}
            placeholder="e.g. Chronos Group"
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Verified Metric Label
          </label>
          <input
            type="text"
            value={formData.resultLabel}
            onChange={(e) => setFormData({ ...formData, resultLabel: e.target.value })}
            placeholder="e.g. ROAS Lift"
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Metric Value
          </label>
          <input
            type="text"
            value={formData.resultValue}
            onChange={(e) => setFormData({ ...formData, resultValue: e.target.value })}
            placeholder="e.g. +42%"
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
      </div>

      <div className="flex items-center space-x-6 pt-2">
        <label className="flex items-center space-x-2 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={formData.isFeatured}
            onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
            className="rounded border-white/20 bg-[#090D1A] text-[#5878FF]"
          />
          <span>Feature on Homepage Showcase</span>
        </label>
        <label className="flex items-center space-x-2 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={formData.isClientApproved}
            onChange={(e) => setFormData({ ...formData, isClientApproved: e.target.checked })}
            className="rounded border-white/20 bg-[#090D1A] text-[#5878FF]"
          />
          <span>Client Approval Confirmed</span>
        </label>
      </div>

      <div className="flex items-center justify-end space-x-4 pt-6 border-t border-white/10">
        <Link
          href="/admin/work"
          className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 rounded-xl bg-[#5878FF] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-lg shadow-[#5878FF]/20 flex items-center space-x-2 disabled:opacity-50"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>Save & Publish to Website</span>
        </button>
      </div>
    </form>
  );
}
