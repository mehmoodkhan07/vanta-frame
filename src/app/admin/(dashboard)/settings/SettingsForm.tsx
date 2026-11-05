'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateSiteSettingsAction } from '@/lib/actions/adminActions';
import { CheckCircle2, Loader2 } from 'lucide-react';

interface SettingsFormProps {
  initialSettings: {
    brandName: string;
    tagline: string;
    contactEmail: string;
    phone: string;
    locationLabel: string;
    heroTitle: string;
    heroSubtitle: string;
  };
}

export function SettingsForm({ initialSettings }: SettingsFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState(initialSettings);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);

    const res = await updateSiteSettingsAction({
      brandName: formData.brandName,
      tagline: formData.tagline,
      contactEmail: formData.contactEmail,
      phone: formData.phone,
      locationLabel: formData.locationLabel,
      homepage: {
        heroTitle: formData.heroTitle,
        heroSubtitle: formData.heroSubtitle,
      },
    });

    if (res.success) {
      setSuccess('Site settings updated and cache revalidated!');
      router.refresh();
    } else {
      alert('Failed to update site settings');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-[#101728] border border-white/10 rounded-2xl p-6 sm:p-8">
      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Brand Studio Name *
          </label>
          <input
            type="text"
            required
            value={formData.brandName}
            onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Studio Tagline *
          </label>
          <input
            type="text"
            required
            value={formData.tagline}
            onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Public Contact Email *
          </label>
          <input
            type="email"
            required
            value={formData.contactEmail}
            onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Studio Phone
          </label>
          <input
            type="text"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Operating Locations
          </label>
          <input
            type="text"
            value={formData.locationLabel}
            onChange={(e) => setFormData({ ...formData, locationLabel: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
      </div>

      <div className="pt-4 border-t border-white/10 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
          Homepage Hero Headline & Statement
        </h3>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Hero Headline
          </label>
          <input
            type="text"
            value={formData.heroTitle}
            onChange={(e) => setFormData({ ...formData, heroTitle: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
            Hero Supporting Paragraph
          </label>
          <textarea
            rows={3}
            value={formData.heroSubtitle}
            onChange={(e) => setFormData({ ...formData, heroSubtitle: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
          />
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 rounded-xl bg-[#5878FF] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-md shadow-[#5878FF]/20 flex items-center space-x-2 disabled:opacity-50"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>Update Site Settings</span>
        </button>
      </div>
    </form>
  );
}
