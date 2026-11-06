import { ContactForm } from '@/components/site/ContactForm';
import { Mail, Clock, MapPin, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Contact VantaFrame Creative Studio — Start Your Project',
  description:
    'Submit your creative brief for AI advertising, commercials, creator editing, and real estate films. Get a response within 24 hours.',
};

export default function ContactPage() {
  return (
    <div className="space-y-20 sm:space-y-28 pb-24 ambient-mesh overflow-hidden">
      {/* ------------------------------------------------------------------ */}
      {/* 1. HERO HEADER                                                     */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative pt-28 pb-12 px-4 sm:px-6 lg:px-8 cyber-grid overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[550px] max-w-[90vw] h-[350px] bg-[#8B35FF]/18 blur-[160px] pointer-events-none rounded-full" />
        <div className="absolute top-40 right-10 w-[500px] max-w-[90vw] h-[400px] bg-[#12BFFF]/16 blur-[150px] pointer-events-none rounded-full" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-semibold text-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-[#12BFFF]" />
            <span>Direct Studio Inquiries</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
            Initiate Production &amp; <br />
            <span className="text-gradient-purple-blue">Request a Project Quote</span>
          </h1>

          <p className="text-base sm:text-lg text-[#AAB2C5] max-w-2xl mx-auto leading-relaxed">
            Tell us about your brand vision, target platforms, timeline, and key deliverables. Our executive creative producers will craft a tailored scope within 24 hours.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. FORM & STUDIO CHANNELS                                          */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form */}
          <div className="lg:col-span-8 p-8 sm:p-12 rounded-3xl glass-card-elevated border border-white/10 shadow-2xl">
            <ContactForm />
          </div>

          {/* Sidebar Channels */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 rounded-3xl glass-card space-y-6">
              <h3 className="text-lg font-bold text-white">Production Channels</h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start space-x-3 text-slate-300">
                  <div className="w-8 h-8 rounded-xl bg-[#8B35FF]/20 flex items-center justify-center text-[#A855F7] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Direct Production Email</div>
                    <div className="text-[#AAB2C5] mt-0.5 font-mono">hello@vantaframe.studio</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-slate-300">
                  <div className="w-8 h-8 rounded-xl bg-[#12BFFF]/20 flex items-center justify-center text-[#12BFFF] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Turnaround Commitment</div>
                    <div className="text-[#AAB2C5] mt-0.5">Guaranteed quotation within 24 business hours</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-slate-300">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Creative Hubs</div>
                    <div className="text-[#AAB2C5] mt-0.5">Los Angeles &bull; New York &bull; Global Remote</div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 space-y-2.5 text-xs text-slate-300">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Strict NDA Available On Request</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Transparent Fixed-Fee Milestone Quotes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
