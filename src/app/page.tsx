import Link from 'next/link';
import {
  ArrowRight,
  Play,
  Sparkles,
  Video,
  UserCheck,
  Home as HomeIcon,
  Layers,
  Film,
  TrendingUp,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Star,
  Zap,
  Globe2,
  Cpu,
  MonitorPlay,
  Crown,
} from 'lucide-react';
import {
  getPublicProjects,
  getPublicServices,
  getPublicTestimonials,
  getPublicFAQs,
  getPublicSiteSettings,
} from '@/lib/dal/publicQueries';
import { ProjectCard } from '@/components/site/ProjectCard';
import { ContactForm } from '@/components/site/ContactForm';
import { HeroCinematicStudioComposition } from '@/components/site/HeroCinematicStudioComposition';
import { HeroTypewriterText } from '@/components/site/HeroTypewriterText';
import { ExpandableServicesGrid } from '@/components/site/ExpandableServicesGrid';
import { ExpandableProjectsGrid } from '@/components/site/ExpandableProjectsGrid';

export const revalidate = 60; // ISR cache revalidation

export default async function HomePage() {
  const [featuredProjects, services, testimonials, faqs, settings] = await Promise.all([
    getPublicProjects({ featuredOnly: true, limit: 6 }),
    getPublicServices(),
    getPublicTestimonials(),
    getPublicFAQs('global'),
    getPublicSiteSettings(),
  ]);

  const serviceIconMap: Record<string, any> = {
    Sparkles: Sparkles,
    Video: Video,
    UserCheck: UserCheck,
    Home: HomeIcon,
    Layers: Layers,
    Film: Film,
  };

  return (
    <div className="space-y-24 sm:space-y-36 pb-24 overflow-hidden ambient-mesh">
      {/* ------------------------------------------------------------------ */}
      {/* 1. CINEMATIC HERO SECTION (Directly Matching Reference Image)       */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center pt-8 sm:pt-12 lg:pt-14 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 cyber-grid">
        {/* Ambient Glow Orbs */}
        <div className="absolute top-10 left-1/4 w-[600px] h-[350px] bg-[#8B35FF]/18 blur-[160px] pointer-events-none rounded-full" />
        <div className="absolute top-20 right-10 w-[550px] h-[400px] bg-[#12BFFF]/16 blur-[150px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center relative z-10">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Small Badge: Next-Gen Creative Agency */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-semibold text-slate-200">
              <Sparkles className="w-3.5 h-3.5 text-[#12BFFF]" />
              <span>Next-Gen Creative Agency</span>
            </div>

            {/* Main Headline: Turn Ideas Into Dynamic Typewriter Text */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08] min-h-[110px] sm:min-h-[140px] lg:min-h-[160px]">
              Turn Ideas Into <br />
              <HeroTypewriterText />
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base text-[#AAB2C5] max-w-xl leading-relaxed mx-auto lg:mx-0">
              Authority Video Editing for Coaches &amp; Creators. YouTube Long-Form &amp; Viral Shorts/Reels. AI Commercials that drive explosive client acquisition.
            </p>

            {/* Four Service Tag Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-left">
              <Link href="/services/coach-consultant-editing" className="flex items-center space-x-2 p-2 rounded-xl bg-gradient-to-r from-[#8B35FF]/20 to-[#6366F1]/20 border border-[#8B35FF]/40 hover:border-[#12BFFF]/60 transition-colors">
                <UserCheck className="w-4 h-4 text-[#C084FC] shrink-0" />
                <span className="text-[11px] font-bold text-white">Coaches &amp; Creators</span>
              </Link>
              <Link href="/work?type=coach_edit" className="flex items-center space-x-2 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors">
                <MonitorPlay className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="text-[11px] font-semibold text-slate-200">YouTube &amp; Shorts</span>
              </Link>
              <Link href="/services/ai-advertising" className="flex items-center space-x-2 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors">
                <Sparkles className="w-4 h-4 text-[#A855F7] shrink-0" />
                <span className="text-[11px] font-semibold text-slate-300">AI Ads &amp; Commercials</span>
              </Link>
              <Link href="/services/real-estate-video" className="flex items-center space-x-2 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors">
                <HomeIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[11px] font-semibold text-slate-300">Real Estate Films</span>
              </Link>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-bold text-white btn-gradient-primary flex items-center justify-center space-x-2 shadow-2xl"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>

              <Link
                href="/work"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full text-sm font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md transition-all flex items-center justify-center space-x-2.5"
              >
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                  <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                </div>
                <span>Watch Our Showreel</span>
              </Link>
            </div>
          </div>

          {/* Right Column: 3D Floating Video Editor Composition */}
          <div className="lg:col-span-6 relative pt-4 lg:pt-0">
            <HeroCinematicStudioComposition />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. TRUST & SOCIAL PROOF STRIP                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-3xl glass-pill flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Executive Client Rating */}
          <div className="flex items-center space-x-4">
            <div className="flex -space-x-2 overflow-hidden">
              <img
                className="inline-block h-9 w-9 rounded-full ring-2 ring-[#050711]"
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                alt="Client Reviewer"
              />
              <img
                className="inline-block h-9 w-9 rounded-full ring-2 ring-[#050711]"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                alt="Client Reviewer"
              />
              <img
                className="inline-block h-9 w-9 rounded-full ring-2 ring-[#050711]"
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
                alt="Client Reviewer"
              />
            </div>
            <div>
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-300 font-semibold mt-0.5">Verified Executive Client Delivery</p>
            </div>
          </div>

          {/* Supported Media & Ad Platforms */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span className="hover:text-white transition-colors">Meta Ads</span>
            <span className="hover:text-white transition-colors">YouTube 4K</span>
            <span className="hover:text-white transition-colors">TikTok Creative</span>
            <span className="hover:text-white transition-colors">Google Ads</span>
            <span className="hover:text-white transition-colors">Adobe Premiere &amp; After Effects</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2.5 SIGNATURE SPOTLIGHT: COACHES, CONSULTANTS & YOUTUBE / REELS    */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-12 lg:p-14 bg-gradient-to-br from-[#10172A] via-[#090E1F] to-[#050711] border-2 border-[#8B35FF]/40 shadow-2xl shadow-[#8B35FF]/20 overflow-hidden">
          {/* Ambient Spotlight Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#8B35FF]/25 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#12BFFF]/20 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Spotlight Pitch */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#8B35FF]/20 border border-[#8B35FF]/40 backdrop-blur-md">
                <Crown className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#C084FC]">
                  #1 Signature Specialization
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.12]">
                Authority Video Engine for <br />
                <span className="text-gradient-purple-blue">Coaches, Consultants &amp; Creators</span>
              </h2>

              <p className="text-sm sm:text-base text-[#AAB2C5] leading-relaxed">
                Turn your raw talking-head videos, podcasts, and masterclasses into authority-commanding assets. We handle full-scale <strong className="text-white">YouTube Long-Form Videos</strong> and extract viral <strong className="text-white">Shorts, Instagram Reels &amp; TikTok clips</strong> with kinetic subtitles, custom motion graphics, sound design, and retention hooks.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center space-x-2 text-rose-400 font-bold text-sm">
                    <MonitorPlay className="w-5 h-5" />
                    <span>YouTube Long-Form Mastery</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    High retention editing, storytelling hooks, seamless multicam cuts, B-roll integration, and CTR-maximizing 4K thumbnails.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center space-x-2 text-[#12BFFF] font-bold text-sm">
                    <Zap className="w-5 h-5" />
                    <span>Viral Reels &amp; Shorts Machine</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Hormozi-style animated typography, zoom cuts, sound effects, and psychological hooks engineered to convert views into high-ticket leads.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <Link
                  href="/services/coach-consultant-editing"
                  className="px-8 py-3.5 rounded-full text-sm font-bold text-white btn-gradient-primary flex items-center justify-center space-x-2 shadow-xl shadow-[#8B35FF]/30"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Explore Coach &amp; Creator Editing</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
                <Link
                  href="/work?type=coach_edit"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-center space-x-2"
                >
                  <Play className="w-3.5 h-3.5 fill-white text-white" />
                  <span>See Creator Case Studies</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Visual Showcase (Reel Preview + YouTube Card) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Vertical Reel Mockup Card */}
              <div className="p-4 sm:p-5 rounded-3xl glass-card-elevated border border-white/20 shadow-2xl relative overflow-hidden group">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs text-slate-400">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-bold text-white">Viral Short-Form Format (9:16)</span>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">1.8M+ Views</span>
                </div>

                <div className="mt-3 relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80"
                    alt="Podcast talking head recording"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050711] via-transparent to-transparent opacity-80" />
                  
                  {/* Overlay Subtitle Pill */}
                  <div className="absolute bottom-3 left-3 right-3 text-center">
                    <span className="inline-block px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-amber-400/60 text-xs sm:text-sm font-black text-amber-300 tracking-wide shadow-xl">
                      &quot;HOW WE SCALED TO $100K/MO WITHOUT ADS...&quot;
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between text-xs text-slate-400">
                  <span>✓ Dynamic Subtitles</span>
                  <span>✓ Sound FX</span>
                  <span>✓ 4K Multicam Sync</span>
                </div>
              </div>

              {/* YouTube Long-Form Stat Pill */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
                    <MonitorPlay className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Full YouTube Channel Management</p>
                    <p className="text-[11px] text-slate-400">Long-form edits, retention curves, thumbnails</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-emerald-400">+340%</span>
                  <p className="text-[10px] text-slate-500">Watch Time</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 3. CORE SERVICES OVERVIEW                                          */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#12BFFF] mb-3">
              <Zap className="w-3.5 h-3.5 text-[#12BFFF]" />
              <span>Full-Spectrum Creative Disciplines</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Creative Services Built for Modern Brands
            </h2>
          </div>
          <p className="text-[#AAB2C5] max-w-md text-sm mt-4 md:mt-0 leading-relaxed">
            Tailored creative units executing photorealistic AI video generation, brand commercials, executive short-form editing, and architectural property films.
          </p>
        </div>

        {/* Dynamic Expandable Services Grid (2 per row on mobile with 'See All') */}
        <ExpandableServicesGrid
          services={services.map((s) => ({
            id: s.id,
            name: s.name,
            slug: s.slug,
            shortDescription: s.shortDescription,
            iconKey: s.iconKey || undefined,
          }))}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 4. FEATURED DATABASE PORTFOLIO CASE STUDIES                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#A855F7] mb-3">
              <Film className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>Studio Work Archive</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Work That Speaks for Itself
            </h2>
          </div>
          <Link
            href="/work"
            className="text-sm font-semibold text-[#12BFFF] hover:text-white flex items-center space-x-1.5 mt-4 sm:mt-0 transition-colors"
          >
            <span>View All Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Dynamic Expandable Projects Grid (2 per row on mobile with 'See All') */}
        <ExpandableProjectsGrid projects={featuredProjects} />
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 5. WHY CHOOSE VANTAFRAME (Studio Principles)                       */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl glass-card-elevated border border-white/10 relative overflow-hidden">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#12BFFF]">
              <Cpu className="w-3.5 h-3.5 text-[#12BFFF]" />
              <span>Agency Philosophy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              More Than Content. <br />
              <span className="text-gradient-purple-blue">Creative That Moves Brands Forward.</span>
            </h2>
            <p className="text-base text-[#AAB2C5] leading-relaxed">
              We bridge the gap between cinematic Hollywood-tier VFX and performance marketing algorithms. Every frame is engineered for retention, psychological hooks, and high-ticket customer conversion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-10 border-t border-white/10">
            <div className="space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#A855F7]" />
                Zero Stock Mediocrity
              </h3>
              <p className="text-xs text-[#AAB2C5] leading-relaxed">
                Bespoke generative neural assets, real camera footage, and custom motion graphics crafted specifically for your brand guidelines.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#12BFFF]" />
                Algorithmic Hook Retention
              </h3>
              <p className="text-xs text-[#AAB2C5] leading-relaxed">
                First 3-second hook variations designed systematically to conquer Meta Reels, TikTok, and YouTube Shorts recommendation graphs.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Under 14-Day Delivery
              </h3>
              <p className="text-xs text-[#AAB2C5] leading-relaxed">
                Streamlined review cycles, prompt communication, and rapid turnaround so your marketing campaigns never stall waiting for assets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 6. OUR FOUR-STEP CREATIVE PROCESS                                  */}
      {/* ------------------------------------------------------------------ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-[#A855F7]">
            Production Workflow
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            From First Idea to Final Delivery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl glass-card space-y-3">
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-[#8B35FF]">
              01
            </span>
            <h3 className="text-lg font-bold text-white">Discover</h3>
            <p className="text-xs text-[#AAB2C5] leading-relaxed">
              We align on your target audience personas, campaign conversion objectives, and aesthetic brand language.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card space-y-3">
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-[#6366F1]">
              02
            </span>
            <h3 className="text-lg font-bold text-white">Create</h3>
            <p className="text-xs text-[#AAB2C5] leading-relaxed">
              Our studio develops neural prompts, edits raw footage, builds 3D typography, and syncs tactile sound design.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card space-y-3">
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-[#12BFFF]">
              03
            </span>
            <h3 className="text-lg font-bold text-white">Refine</h3>
            <p className="text-xs text-[#AAB2C5] leading-relaxed">
              Collaborative revision review to fine-tune pacing, subtitle dynamics, color grading, and aspect ratio cutdowns.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-card space-y-3">
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-emerald-400">
              04
            </span>
            <h3 className="text-lg font-bold text-white">Deliver</h3>
            <p className="text-xs text-[#AAB2C5] leading-relaxed">
              Export in ProRes master quality + compressed web variants ready for immediate ad spend deployment and viral posting.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 7. VERIFIED CLIENT TESTIMONIALS                                    */}
      {/* ------------------------------------------------------------------ */}
      {testimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#12BFFF]">
              Real Client Outcomes
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              What Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-8 rounded-3xl glass-card flex flex-col justify-between space-y-6"
              >
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-200 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-xs text-slate-400">
                    {t.role} &bull; {t.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 8. STUDIO FAQS ACCORDION (Database Grounded)                       */}
      {/* ------------------------------------------------------------------ */}
      {faqs.length > 0 && (
        <section id="faqs" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#A855F7]">
              Clear Answers
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Questions? We&apos;ve Got Answers.
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.id}
                className="group p-6 rounded-2xl glass-card transition-all duration-300 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer font-bold text-white text-base">
                  <span>{faq.question}</span>
                  <span className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-slate-400 group-open:rotate-180 transition-transform">
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </span>
                </summary>
                <p className="mt-4 text-sm text-[#AAB2C5] leading-relaxed pt-2 border-t border-white/5">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 9. FINAL PROJECT KICKOFF CTA & INQUIRY FORM                        */}
      {/* ------------------------------------------------------------------ */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 p-8 sm:p-14 rounded-3xl glass-card-elevated border border-white/10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#12BFFF]">
              <Sparkles className="w-3.5 h-3.5 text-[#12BFFF]" />
              <span>Project Inquiries</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Ready to Make Something <br />
              <span className="text-gradient-purple-blue">Remarkable?</span>
            </h2>
            <p className="text-sm text-[#AAB2C5] leading-relaxed">
              Tell us about your visual concept, target audience, and timeframe. We will prepare an executive creative plan and customized quotation within 24 hours.
            </p>
            <div className="pt-4 space-y-3 text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>NDA &amp; IP Protection Guaranteed</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Dedicated Creative Director &amp; VFX Team</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
