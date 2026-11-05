'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface ContactFormProps {
  defaultService?: string;
}

export function ContactForm({ defaultService }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    serviceInterest: defaultService || 'ai-advertising',
    projectType: 'Commercial Video',
    budgetRange: '$5,000 - $15,000',
    timeline: '2-4 Weeks',
    message: '',
    consent: true,
    honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessMessage(data.message);
        setFormData({
          name: '',
          email: '',
          company: '',
          serviceInterest: defaultService || 'ai-advertising',
          projectType: 'Commercial Video',
          budgetRange: '$5,000 - $15,000',
          timeline: '2-4 Weeks',
          message: '',
          consent: true,
          honeypot: '',
        });
      } else {
        setErrorMessage(data.message || 'Validation error. Please verify your fields.');
      }
    } catch {
      setErrorMessage('Network error. Failed to submit inquiry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card-elevated rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      {successMessage ? (
        <div className="py-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white">Inquiry Received</h3>
          <p className="text-sm text-[#AAB2C5] max-w-md mx-auto leading-relaxed">
            {successMessage}
          </p>
          <button
            onClick={() => setSuccessMessage(null)}
            className="mt-4 px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/20 transition-colors"
          >
            Submit Another Project Brief
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center space-x-3 text-red-400 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Hidden honeypot field for bot suppression */}
          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Marcus Vance"
                className="w-full px-4 py-3.5 rounded-xl bg-[#050711] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-[#8B35FF] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Work Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="marcus@company.com"
                className="w-full px-4 py-3.5 rounded-xl bg-[#050711] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-[#8B35FF] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Company / Brand
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Vance Advisory or E-com Brand"
                className="w-full px-4 py-3.5 rounded-xl bg-[#050711] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-[#8B35FF] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Service Interest *
              </label>
              <select
                value={formData.serviceInterest}
                onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#050711] border border-white/10 text-white text-sm focus:outline-none focus:border-[#8B35FF] transition-colors"
              >
                <option value="ai-advertising">AI-Powered Ad Production</option>
                <option value="product-ads">Product Commercials &amp; 3D Ads</option>
                <option value="coach-consultant-editing">Video Editing for Coaches &amp; Consultants</option>
                <option value="real-estate-video">Real Estate &amp; Home Tour Videos</option>
                <option value="social-media-creatives">Social Media Creatives &amp; Ad Kits</option>
                <option value="general-video-editing">Video Editing &amp; Content Repurposing</option>
                <option value="custom">Full Studio Retainer / Custom Project</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Target Budget Range (USD)
              </label>
              <select
                value={formData.budgetRange}
                onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#050711] border border-white/10 text-white text-sm focus:outline-none focus:border-[#8B35FF] transition-colors"
              >
                <option value="Under $5,000">Under $5,000</option>
                <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                <option value="$15,000 - $35,000">$15,000 - $35,000</option>
                <option value="$35,000+">$35,000+ (Full Brand Campaign)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Desired Timeline
              </label>
              <select
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#050711] border border-white/10 text-white text-sm focus:outline-none focus:border-[#8B35FF] transition-colors"
              >
                <option value="Immediate (1-2 weeks)">Immediate (1-2 weeks)</option>
                <option value="2-4 Weeks">2-4 Weeks</option>
                <option value="1-2 Months">1-2 Months</option>
                <option value="Ongoing Monthly Retainer">Ongoing Monthly Retainer</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Project Brief &amp; Deliverables *
            </label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your brand, target audience, key deliverables, links to references, or current growth bottlenecks..."
              className="w-full px-4 py-3.5 rounded-xl bg-[#050711] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-[#8B35FF] transition-colors resize-none"
            />
          </div>

          <div className="flex items-start space-x-3 pt-2">
            <input
              type="checkbox"
              id="consent"
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
              className="mt-1 h-4 w-4 rounded border-white/20 bg-[#050711] text-[#8B35FF] focus:ring-0"
            />
            <label htmlFor="consent" className="text-xs text-[#AAB2C5]">
              I agree to allow VantaFrame Creative Studio to process this information to evaluate project scope and contact me regarding this inquiry.
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-full text-sm font-bold text-white btn-gradient-primary flex items-center justify-center space-x-2 shadow-2xl disabled:opacity-50 transition-all cursor-pointer hover:scale-[1.01]"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Transmitting Project Brief...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Creative Brief</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
