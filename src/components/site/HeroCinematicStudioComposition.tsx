'use client';

import { Play, Sparkles, TrendingUp, Crown, Film, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export function HeroCinematicStudioComposition() {
  return (
    <div className="relative w-full max-w-[580px] lg:max-w-none mx-auto aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center select-none pointer-events-auto">
      {/* Dynamic Purple/Violet/Cyan Ribbon Trails */}
      <svg
        className="absolute -top-12 -left-12 w-[130%] h-[130%] pointer-events-none z-0 animate-ribbon"
        viewBox="0 0 600 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 50 400 C 120 150, 480 80, 520 280 C 550 420, 280 480, 200 380"
          stroke="url(#purpleCyanGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="8 6"
        />
        <path
          d="M 100 80 C 350 40, 500 200, 420 420"
          stroke="url(#violetGlowGrad)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="purpleCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B35FF" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#12BFFF" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="violetGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#12BFFF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8B35FF" stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Video Editor Canvas (Rotated 3D Floating Tablet/Monitor) */}
      <div className="relative z-10 w-[92%] sm:w-[86%] rounded-3xl bg-[#090D1C]/90 border border-white/20 p-2 sm:p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl rotate-[1.5deg] hover:rotate-0 transition-transform duration-500 animate-float-hero">
        {/* Editor Screen Header Bar */}
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 text-[10px] text-slate-400">
          <div className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-mono text-[9px] text-slate-300">timeline_v4_master.4k</span>
          </div>
          <div className="flex items-center space-x-2 text-[9px] font-mono">
            <span className="text-[#12BFFF] font-bold">REC 00:04:12</span>
            <span className="px-1.5 py-0.5 rounded bg-white/10 text-white font-semibold">60 FPS</span>
          </div>
        </div>

        {/* Cinematic Main Viewport */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-900 group cursor-pointer border border-white/5">
          {/* High-res cinematic video production background */}
          <img
            src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80"
            alt="Cinematic Cameraman & Production"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
          />

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090D1C] via-transparent to-transparent opacity-80" />

          {/* Central Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/15 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#8B35FF]/60 transition-all duration-300">
              <Play className="w-6 h-6 text-white fill-white ml-1" />
            </div>
          </div>

          {/* Lower HUD Overlay */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-white">
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded-full bg-[#8B35FF]/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider">
                VFX Rendered
              </span>
              <span className="text-slate-300 text-[10px] hidden sm:inline">Color Grade: Film Noir</span>
            </div>
            <span className="font-mono text-[10px] text-slate-300">LUT: VantaCinema_Pro</span>
          </div>
        </div>

        {/* Video Editing Timeline Tracks */}
        <div className="mt-2.5 space-y-1.5 px-1 pb-1 font-mono text-[9px]">
          {/* Video Track 1 */}
          <div className="h-4.5 rounded-lg bg-[#8B35FF]/30 border border-[#8B35FF]/50 flex items-center px-2 justify-between text-[#E9D5FF]">
            <span>V1: AI_Macro_Simulation.mp4</span>
            <span className="text-[8px] opacity-75">100% Synced</span>
          </div>
          {/* Audio Track 1 */}
          <div className="h-4 rounded-lg bg-[#12BFFF]/20 border border-[#12BFFF]/40 flex items-center px-2 justify-between text-[#BAE6FD]">
            <span>A1: Haptic_Stereo_Master.wav</span>
            <span className="text-[8px] opacity-75">-14 LUFS</span>
          </div>
        </div>
      </div>

      {/* Floating 3D Badge 1: Coach & Creator Authority (Top-Left) */}
      <div className="absolute -top-4 sm:-top-6 left-2 sm:left-4 z-20 px-4 py-2.5 rounded-2xl glass-card-elevated border border-white/20 shadow-2xl flex items-center space-x-3 animate-float-hero">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-[#8B35FF] flex items-center justify-center text-white shadow-md shadow-rose-500/40">
          <Play className="w-4 h-4 fill-white text-white ml-0.5" />
        </div>
        <div>
          <p className="text-xs font-black text-white tracking-wide">YouTube &amp; Reels</p>
          <p className="text-[10px] text-slate-300 font-medium">Coach &amp; Creator Mastery</p>
        </div>
      </div>

      {/* Floating 3D Badge 2: 4K Ultra HD Crown (Top-Right) */}
      <div className="absolute -top-3 sm:-top-5 right-2 sm:right-6 z-20 px-4 py-2.5 rounded-2xl glass-card-elevated border border-white/20 shadow-2xl flex items-center space-x-3 animate-float-reverse">
        <div className="text-right">
          <div className="flex items-center justify-end space-x-1">
            <span className="text-sm font-black text-white">4K</span>
            <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          </div>
          <p className="text-[9px] text-slate-400 font-semibold tracking-wider uppercase">Ultra HD</p>
        </div>
      </div>

      {/* Floating 3D Badge 3: Grow Faster Analytics Card (Middle-Right) */}
      <div className="absolute top-1/2 -right-3 sm:-right-6 -translate-y-1/2 z-20 px-3.5 py-2.5 rounded-2xl glass-card-elevated border border-white/20 shadow-2xl flex items-center space-x-3 animate-float-hero">
        <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <TrendingUp className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-black text-white">Grow Faster</p>
          <p className="text-[10px] text-emerald-400 font-bold">+220% Conversion</p>
        </div>
      </div>

      {/* Floating 3D Badge 4: Real Estate Luxury Property Preview (Bottom-Right) */}
      <div className="absolute -bottom-6 sm:-bottom-8 right-4 sm:right-10 z-20 w-36 sm:w-44 rounded-2xl overflow-hidden glass-card-elevated border border-white/25 shadow-2xl animate-float-reverse">
        <div className="relative aspect-[4/3] w-full">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=500&q=80"
            alt="Luxury Architecture Property"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050711] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-[10px] text-white">
            <span className="font-bold text-[9px]">Bel-Air Villa</span>
            <span className="text-[#12BFFF] font-bold text-[9px]">$18M Tour</span>
          </div>
        </div>
      </div>

      {/* Floating 3D Badge 5: Video Clapper Mini-Icon (Bottom-Left) */}
      <div className="absolute bottom-2 left-4 sm:left-8 z-20 w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#8B35FF] to-[#6366F1] p-0.5 shadow-xl shadow-[#8B35FF]/40 animate-float-hero flex items-center justify-center">
        <div className="w-full h-full bg-[#090D1C] rounded-[14px] flex items-center justify-center text-[#A855F7]">
          <Film className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

