'use client';

import { useState, useEffect } from 'react';
import { X, Sparkles, Send, CheckCircle2, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export function LeadCaptureModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceInterest: 'AI Advertisement Production',
    budgetRange: '$2,500 - $5,000',
    projectDescription: '',
    honeypot: '',
  });
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Show modal on page load and on every reload
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.email || !formData.projectDescription) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/leads/modal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setIsSuccess(true);
        localStorage.setItem('vf_modal_submitted', 'true');
        setTimeout(() => {
          setIsOpen(false);
        }, 3200);
      } else {
        setErrorMsg(json.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again or reach out directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-lg rounded-3xl glass-card-elevated border border-white/20 p-6 sm:p-8 shadow-2xl overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Glow Orb in Background */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#8B35FF]/30 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#12BFFF]/20 blur-3xl pointer-events-none rounded-full" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">Project Brief Received!</h3>
            <p className="text-sm text-[#AAB2C5] max-w-sm mx-auto leading-relaxed">
              Thank you, <span className="text-white font-medium">{formData.name}</span>. A senior creative producer will review your vision and reply within 12 hours.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center text-xs text-[#12BFFF] font-semibold gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Closing automatically...
              </span>
            </div>
          </div>
        ) : (
          <div>
            {/* Modal Header */}
            <div className="space-y-2 mb-6">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#8B35FF]/20 border border-[#8B35FF]/40 text-[11px] font-bold text-[#C084FC]">
                <Sparkles className="w-3 h-3 text-[#12BFFF]" />
                <span>Special Creative Studio Offer</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                Let’s Build Your Next High-Impact Video
              </h2>
              <p className="text-xs sm:text-sm text-[#AAB2C5]">
                Get a free creative concept, storyboard preview, and estimated ROAS roadmap for your brand.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Honeypot field */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Vance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#8B35FF] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#8B35FF] transition-all"
                  />
                </div>
              </div>

              {/* Service Interest & Budget Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Primary Service *
                  </label>
                  <select
                    value={formData.serviceInterest}
                    onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d1326] border border-white/10 text-white text-xs focus:outline-none focus:border-[#8B35FF] transition-all"
                  >
                    <option value="AI Advertisement Production">AI Advertisement Production</option>
                    <option value="Product Commercials">Product Commercials</option>
                    <option value="Creator & Coach Video Editing">Creator &amp; Coach Video Editing</option>
                    <option value="Luxury Real Estate Property Films">Luxury Real Estate Films</option>
                    <option value="Visual Storytelling & VFX">Visual Storytelling &amp; VFX</option>
                    <option value="End-to-End Social Video Retainer">Full Studio Retainer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Target Budget
                  </label>
                  <select
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d1326] border border-white/10 text-white text-xs focus:outline-none focus:border-[#8B35FF] transition-all"
                  >
                    <option value="Under $2,500">Under $2,500</option>
                    <option value="$2,500 - $5,000">$2,500 - $5,000</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="$10,000+">$10,000+ (Enterprise / Retainer)</option>
                  </select>
                </div>
              </div>

              {/* Project Brief */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Tell Us About Your Vision *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. We are launching a new consumer tech product and need 3 high-impact 30s 3D/AI video ads for Meta and TikTok..."
                  value={formData.projectDescription}
                  onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#8B35FF] transition-all resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-full text-xs sm:text-sm font-bold text-white btn-gradient-primary flex items-center justify-center space-x-2 shadow-lg disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting Brief...</span>
                  ) : (
                    <>
                      <span>Get Free Creative Roadmap &amp; Quote</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 px-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Confidential NDA Protected
                </span>
                <span>Response in &lt; 12 Hours</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

