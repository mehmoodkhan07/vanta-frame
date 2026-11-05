'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ArrowRight,
  Sparkles,
  ChevronDown,
  Search,
  Lock,
  Film,
  Video,
  UserCheck,
  Home as HomeIcon,
  HelpCircle,
  BookOpen,
} from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [portfolioDropdown, setPortfolioDropdown] = useState(false);
  const [resourcesDropdown, setResourcesDropdown] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Close dropdowns on route change or ESC
  useEffect(() => {
    setServicesDropdown(false);
    setPortfolioDropdown(false);
    setResourcesDropdown(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesDropdown(false);
        setPortfolioDropdown(false);
        setResourcesDropdown(false);
        setSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Determine active states for parent items and standalone links
  const isHomeActive = pathname === '/';
  const isServicesActive = pathname.startsWith('/services');
  const isPortfolioActive = pathname.startsWith('/work');
  const isAboutActive = pathname === '/about';
  const isResourcesActive = pathname === '/privacy' || pathname === '/terms' || pathname.startsWith('/resources');
  const isPricingActive = pathname === '/#pricing';
  const isContactActive = pathname === '/contact';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo (Left) */}
        <Link href="/" className="flex items-center space-x-3 group shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#8B35FF] via-[#6366F1] to-[#12BFFF] flex items-center justify-center p-0.5 shadow-lg shadow-[#8B35FF]/30 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-[#050711] rounded-[14px] flex items-center justify-center">
              <span className="text-white font-black text-xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-tr from-white via-slate-100 to-[#12BFFF]">
                V
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-extrabold tracking-tight text-lg leading-tight group-hover:text-[#A855F7] transition-colors">
              VantaFrame
            </span>
            <span className="text-[10px] tracking-widest text-[#AAB2C5] uppercase font-semibold">
              Creative Studio
            </span>
          </div>
        </Link>

        {/* Floating Pill Center Navigation (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-1 px-4 py-2 rounded-full glass-pill border border-white/10 shadow-2xl relative">
          {/* Home */}
          <Link
            href="/"
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
              isHomeActive
                ? 'bg-gradient-to-r from-[#8B35FF]/30 to-[#6366F1]/30 text-white border border-[#8B35FF]/40 shadow-sm'
                : 'text-[#AAB2C5] hover:text-white'
            }`}
          >
            <span>Home</span>
            {isHomeActive && <span className="w-1.5 h-1.5 rounded-full bg-[#12BFFF] animate-pulse" />}
          </Link>

          {/* Services Dropdown (Shared interaction boundary) */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <button
              onClick={() => setServicesDropdown((prev) => !prev)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                isServicesActive
                  ? 'bg-gradient-to-r from-[#8B35FF]/30 to-[#6366F1]/30 text-white border border-[#8B35FF]/40'
                  : 'text-[#AAB2C5] hover:text-white'
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Bridge element preventing cursor drop */}
            <div className={`absolute top-full left-0 w-full h-3 ${servicesDropdown ? 'block' : 'hidden'}`} />

            {servicesDropdown && (
              <div className="absolute top-[calc(100%+8px)] left-0 w-72 p-3 rounded-2xl glass-card-elevated shadow-2xl border border-white/15 flex flex-col gap-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <Link
                  href="/services/ai-advertising"
                  className="p-2.5 rounded-xl hover:bg-white/5 flex items-center gap-3 group transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#8B35FF]/20 flex items-center justify-center text-[#A855F7]">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-[#12BFFF]">AI Advertisements</p>
                    <p className="text-[10px] text-slate-400">Prompt-to-cinema visual campaigns</p>
                  </div>
                </Link>

                <Link
                  href="/services/product-ads"
                  className="p-2.5 rounded-xl hover:bg-white/5 flex items-center gap-3 group transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#6366F1]/20 flex items-center justify-center text-[#818CF8]">
                    <Film className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-[#12BFFF]">Product Commercials</p>
                    <p className="text-[10px] text-slate-400">Cinematic 3D & tactile ads</p>
                  </div>
                </Link>

                <Link
                  href="/services/coach-consultant-editing"
                  className="p-2.5 rounded-xl hover:bg-white/5 flex items-center gap-3 group transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#12BFFF]/20 flex items-center justify-center text-[#12BFFF]">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-[#12BFFF]">Coaches & Creators</p>
                    <p className="text-[10px] text-slate-400">Authority vertical short-form editing</p>
                  </div>
                </Link>

                <Link
                  href="/services/real-estate-video"
                  className="p-2.5 rounded-xl hover:bg-white/5 flex items-center gap-3 group transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <HomeIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-[#12BFFF]">Real Estate Films</p>
                    <p className="text-[10px] text-slate-400">FPV & architectural property tours</p>
                  </div>
                </Link>

                <div className="pt-2 border-t border-white/5">
                  <Link
                    href="/services"
                    className="text-[11px] font-semibold text-[#A855F7] hover:text-[#12BFFF] flex items-center justify-between px-2 py-1"
                  >
                    <span>View all 6 creative disciplines</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Portfolio Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setPortfolioDropdown(true)}
            onMouseLeave={() => setPortfolioDropdown(false)}
          >
            <button
              onClick={() => setPortfolioDropdown((prev) => !prev)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                isPortfolioActive
                  ? 'bg-gradient-to-r from-[#8B35FF]/30 to-[#6366F1]/30 text-white border border-[#8B35FF]/40'
                  : 'text-[#AAB2C5] hover:text-white'
              }`}
            >
              <span>Portfolio</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${portfolioDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Bridge element */}
            <div className={`absolute top-full left-0 w-full h-3 ${portfolioDropdown ? 'block' : 'hidden'}`} />

            {portfolioDropdown && (
              <div className="absolute top-[calc(100%+8px)] left-0 w-64 p-3 rounded-2xl glass-card-elevated shadow-2xl border border-white/15 flex flex-col gap-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <Link
                  href="/work"
                  className="p-2 rounded-xl hover:bg-white/5 text-xs font-medium text-slate-200 hover:text-white"
                >
                  All Studio Projects
                </Link>
                <Link
                  href="/work?type=ai_ad"
                  className="p-2 rounded-xl hover:bg-white/5 text-xs font-medium text-slate-200 hover:text-white flex items-center justify-between"
                >
                  <span>AI Advertisements</span>
                  <span className="text-[10px] text-[#A855F7] font-bold">4.8x ROAS</span>
                </Link>
                <Link
                  href="/work?type=real_estate_tour"
                  className="p-2 rounded-xl hover:bg-white/5 text-xs font-medium text-slate-200 hover:text-white flex items-center justify-between"
                >
                  <span>Luxury Property Tours</span>
                  <span className="text-[10px] text-emerald-400 font-bold">$28M Estate</span>
                </Link>
                <Link
                  href="/work?type=coach_edit"
                  className="p-2 rounded-xl hover:bg-white/5 text-xs font-medium text-slate-200 hover:text-white flex items-center justify-between"
                >
                  <span>Coach Authority Cuts</span>
                  <span className="text-[10px] text-[#12BFFF] font-bold">+220% Growth</span>
                </Link>
              </div>
            )}
          </div>

          {/* About */}
          <Link
            href="/about"
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              isAboutActive
                ? 'bg-gradient-to-r from-[#8B35FF]/30 to-[#6366F1]/30 text-white border border-[#8B35FF]/40'
                : 'text-[#AAB2C5] hover:text-white'
            }`}
          >
            About
          </Link>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setResourcesDropdown(true)}
            onMouseLeave={() => setResourcesDropdown(false)}
          >
            <button
              onClick={() => setResourcesDropdown((prev) => !prev)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                isResourcesActive
                  ? 'bg-gradient-to-r from-[#8B35FF]/30 to-[#6366F1]/30 text-white border border-[#8B35FF]/40'
                  : 'text-[#AAB2C5] hover:text-white'
              }`}
            >
              <span>Resources</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${resourcesDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Bridge element */}
            <div className={`absolute top-full left-0 w-full h-3 ${resourcesDropdown ? 'block' : 'hidden'}`} />

            {resourcesDropdown && (
              <div className="absolute top-[calc(100%+8px)] left-0 w-56 p-2 rounded-2xl glass-card-elevated shadow-2xl border border-white/15 flex flex-col gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <Link
                  href="/#faqs"
                  className="p-2 rounded-xl hover:bg-white/5 text-xs font-medium text-slate-200 hover:text-white flex items-center gap-2"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#12BFFF]" />
                  <span>Studio FAQs</span>
                </Link>
                <Link
                  href="/privacy"
                  className="p-2 rounded-xl hover:bg-white/5 text-xs font-medium text-slate-200 hover:text-white flex items-center gap-2"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#A855F7]" />
                  <span>Privacy Policy</span>
                </Link>
                <Link
                  href="/terms"
                  className="p-2 rounded-xl hover:bg-white/5 text-xs font-medium text-slate-200 hover:text-white flex items-center gap-2"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#12BFFF]" />
                  <span>Terms & Conditions</span>
                </Link>
              </div>
            )}
          </div>

          {/* Pricing */}
          <Link
            href="/#pricing"
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              isPricingActive
                ? 'bg-gradient-to-r from-[#8B35FF]/30 to-[#6366F1]/30 text-white border border-[#8B35FF]/40'
                : 'text-[#AAB2C5] hover:text-white'
            }`}
          >
            Pricing
          </Link>

          {/* Contact */}
          <Link
            href="/contact"
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              isContactActive
                ? 'bg-gradient-to-r from-[#8B35FF]/30 to-[#6366F1]/30 text-white border border-[#8B35FF]/40'
                : 'text-[#AAB2C5] hover:text-white'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Actions (Desktop) */}
        <div className="hidden lg:flex items-center space-x-3 shrink-0">
          <button
            onClick={() => setSearchModalOpen(true)}
            className="p-2.5 rounded-full text-[#AAB2C5] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            title="Search Portfolio & Services"
          >
            <Search className="w-4 h-4" />
          </button>

          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full text-xs font-bold text-white btn-gradient-primary flex items-center space-x-2 shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="/admin/login"
            className="px-3.5 py-2 rounded-full text-xs font-semibold text-[#AAB2C5] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center space-x-1.5"
            title="Studio CMS"
          >
            <Lock className="w-3 h-3 text-[#A855F7]" />
            <span className="hidden xl:inline">Admin</span>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="lg:hidden flex items-center space-x-2">
          <Link
            href="/contact"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white btn-gradient-primary"
          >
            Quote
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-300 hover:text-white bg-white/5 border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Search Modal */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-start justify-center pt-24 px-4">
          <div className="w-full max-w-xl rounded-3xl glass-card-elevated border border-white/20 p-6 space-y-4 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A855F7]">Studio Search</span>
              <button
                onClick={() => setSearchModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search AI ads, property tours, consulting cuts..."
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#050711] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#8B35FF]"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    window.location.href = `/work?type=all`;
                  }
                }}
              />
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-[11px] text-slate-400 mr-2">Quick links:</span>
              <Link
                href="/services/ai-advertising"
                onClick={() => setSearchModalOpen(false)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 text-slate-200 hover:text-white border border-white/5"
              >
                AI Ads
              </Link>
              <Link
                href="/services/real-estate-video"
                onClick={() => setSearchModalOpen(false)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 text-slate-200 hover:text-white border border-white/5"
              >
                Real Estate
              </Link>
              <Link
                href="/work"
                onClick={() => setSearchModalOpen(false)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 text-slate-200 hover:text-white border border-white/5"
              >
                All Projects
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 p-5 rounded-3xl glass-card-elevated border border-white/15 space-y-4 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col space-y-2 text-sm font-semibold">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`p-2.5 rounded-xl ${isHomeActive ? 'bg-[#8B35FF]/20 text-white font-bold' : 'hover:bg-white/5 text-slate-300'}`}
            >
              Home
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`p-2.5 rounded-xl flex items-center justify-between ${isServicesActive ? 'bg-[#8B35FF]/20 text-white font-bold' : 'hover:bg-white/5 text-slate-300'}`}
            >
              <span>Services</span>
              <span className="text-[10px] text-[#A855F7] font-bold">6 Disciplines</span>
            </Link>
            <Link
              href="/work"
              onClick={() => setMobileMenuOpen(false)}
              className={`p-2.5 rounded-xl ${isPortfolioActive ? 'bg-[#8B35FF]/20 text-white font-bold' : 'hover:bg-white/5 text-slate-300'}`}
            >
              Selected Work
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`p-2.5 rounded-xl ${isAboutActive ? 'bg-[#8B35FF]/20 text-white font-bold' : 'hover:bg-white/5 text-slate-300'}`}
            >
              About Studio
            </Link>
            <Link
              href="/#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className={`p-2.5 rounded-xl ${isPricingActive ? 'bg-[#8B35FF]/20 text-white font-bold' : 'hover:bg-white/5 text-slate-300'}`}
            >
              Pricing &amp; Retainers
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`p-2.5 rounded-xl ${isContactActive ? 'bg-[#8B35FF]/20 text-white font-bold' : 'hover:bg-white/5 text-slate-300'}`}
            >
              Contact Us
            </Link>
            <Link
              href="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-white/5 text-slate-300 hover:text-white flex items-center gap-2"
            >
              <Lock className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>Studio CMS Portal</span>
            </Link>
          </div>

          <div className="pt-2 border-t border-white/10">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full text-center text-sm font-bold text-white btn-gradient-primary block shadow-xl"
            >
              Start a Project &rarr;
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
