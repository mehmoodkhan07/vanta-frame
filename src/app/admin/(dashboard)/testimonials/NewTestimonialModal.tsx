'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createTestimonialAction } from '@/lib/actions/adminActions';
import { Plus, Loader2 } from 'lucide-react';

export function NewTestimonialModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [quote, setQuote] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await createTestimonialAction({
      name,
      role,
      company,
      quote,
      consentConfirmed: true,
      status: 'published',
      sortOrder: 0,
    });

    if (res.success) {
      setName('');
      setRole('');
      setCompany('');
      setQuote('');
      setOpen(false);
      router.refresh();
    } else {
      alert(res.error || 'Failed to create testimonial');
    }
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2.5 rounded-xl bg-[#5878FF] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-lg shadow-[#5878FF]/20 flex items-center space-x-1.5 shrink-0 self-start sm:self-auto"
      >
        <Plus className="w-4 h-4" />
        <span>Add Verified Quote</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#101728] border border-white/10 rounded-2xl p-6 w-full max-w-lg space-y-4 shadow-2xl text-left">
            <h3 className="text-base font-bold text-white">Add Verified Testimonial</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Elena Rostova"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                    Company / Brand
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Chronos Horology"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  Role / Title
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Chief Marketing Officer"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  Client Endorsement Quote *
                </label>
                <textarea
                  required
                  rows={4}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="The commercial video doubled our ad spend efficiency in weeks..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF] resize-none"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-[#5878FF] hover:bg-[#4F46E5] text-white text-xs font-semibold flex items-center space-x-1.5 disabled:opacity-50"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Save Testimonial</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
