import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#050711] border-t border-white/10 text-slate-400 pt-20 pb-12 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[250px] bg-gradient-to-t from-[#8B35FF]/10 via-[#12BFFF]/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#8B35FF] via-[#6366F1] to-[#12BFFF] flex items-center justify-center p-0.5 shadow-lg shadow-[#8B35FF]/25">
                <div className="w-full h-full bg-[#050711] rounded-[14px] flex items-center justify-center">
                  <span className="text-white font-black text-xl">V</span>
                </div>
              </div>
              <span className="text-white font-extrabold tracking-tight text-xl">VantaFrame</span>
            </Link>
            <p className="text-sm text-[#AAB2C5] max-w-sm leading-relaxed">
              AI-Powered Advertising. Visual Content. Creative Growth. We engineer commercials, creator content, and luxury architectural films that turn audiences into high-value clients.
            </p>
            <div className="pt-2">
              <p className="text-xs text-slate-400 font-mono">
                Operating in Los Angeles &bull; New York &bull; Global Remote Collaborations
              </p>
            </div>
          </div>

          {/* Agency Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Creative Units</h4>
            <ul className="space-y-2 text-sm text-[#AAB2C5]">
              <li>
                <Link href="/services/ai-advertising" className="hover:text-white transition-colors">
                  AI Ad Production
                </Link>
              </li>
              <li>
                <Link href="/services/product-ads" className="hover:text-white transition-colors">
                  Product Commercials
                </Link>
              </li>
              <li>
                <Link href="/services/coach-consultant-editing" className="hover:text-white transition-colors">
                  Creator &amp; Coach Editing
                </Link>
              </li>
              <li>
                <Link href="/services/real-estate-video" className="hover:text-white transition-colors">
                  Real Estate &amp; Home Tours
                </Link>
              </li>
              <li>
                <Link href="/services/social-media-creatives" className="hover:text-white transition-colors">
                  Social Media Creatives
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Navigation</h4>
            <ul className="space-y-2 text-sm text-[#AAB2C5]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Studio
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Pricing &amp; Retainers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Portals */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Governance &amp; Studio</h4>
            <ul className="space-y-2 text-sm text-[#AAB2C5]">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-white transition-colors flex items-center gap-1.5 text-[#A855F7]">
                  <span>Studio CMS Access</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} VantaFrame Creative Studio. All rights reserved.</p>
          <p className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-slate-400">Production Studio Operational</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
