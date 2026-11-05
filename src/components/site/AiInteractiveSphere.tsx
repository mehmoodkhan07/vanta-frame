'use client';

export function AiInteractiveSphere() {
  return (
    <div className="relative w-full max-w-[480px] aspect-square mx-auto flex items-center justify-center pointer-events-none select-none">
      {/* Outer ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#5878FF]/20 via-[#35C7D5]/15 to-transparent rounded-full blur-3xl animate-pulse-glow" />

      {/* 3D Rotating Rings */}
      <div className="absolute w-[92%] h-[92%] rounded-full border border-[#5878FF]/30 animate-spin [animation-duration:28s]" />
      <div className="absolute w-[78%] h-[78%] rounded-full border border-dashed border-[#35C7D5]/40 animate-spin [animation-duration:18s] [animation-direction:reverse]" />
      <div className="absolute w-[64%] h-[64%] rounded-full border border-[#5878FF]/20 animate-spin [animation-duration:35s]" />

      {/* Core Glowing Orb */}
      <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-[#5878FF] via-[#141C2E] to-[#35C7D5] p-1 shadow-[0_0_80px_rgba(88,120,255,0.4)] animate-float-slow">
        <div className="w-full h-full rounded-full bg-[#0B1020]/80 backdrop-blur-md flex flex-col items-center justify-center p-4 border border-white/20">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#5878FF] to-[#35C7D5] p-0.5 shadow-lg shadow-[#5878FF]/40 mb-3 animate-pulse">
            <div className="w-full h-full bg-[#0B1020] rounded-[14px] flex items-center justify-center">
              <span className="text-white font-black text-xl">AI</span>
            </div>
          </div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-white text-center">
            Neural Engine
          </span>
          <span className="text-[10px] text-[#35C7D5] font-mono mt-1">4K Latent Synthesis</span>
        </div>
      </div>

      {/* Floating 3D HUD Badges */}
      <div className="absolute -top-2 right-4 px-3.5 py-2 rounded-2xl bg-[#141C2E]/90 border border-white/15 backdrop-blur-xl shadow-xl shadow-black/40 animate-float-slow text-left">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] font-bold text-white tracking-wide">Generative VFX</span>
        </div>
        <p className="text-[10px] text-slate-400 font-mono mt-0.5">Prompt-to-Cinema</p>
      </div>

      <div className="absolute bottom-6 -left-3 px-3.5 py-2 rounded-2xl bg-[#141C2E]/90 border border-white/15 backdrop-blur-xl shadow-xl shadow-black/40 animate-float-delayed text-left">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#35C7D5] animate-pulse" />
          <span className="text-[11px] font-bold text-white tracking-wide">4.8x Meta ROAS</span>
        </div>
        <p className="text-[10px] text-slate-400 font-mono mt-0.5">A/B Algorithmic Creatives</p>
      </div>

      <div className="absolute -bottom-2 right-8 px-3.5 py-2 rounded-2xl bg-[#141C2E]/90 border border-white/15 backdrop-blur-xl shadow-xl shadow-black/40 animate-float-slow text-left">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#5878FF]" />
          <span className="text-[11px] font-bold text-white tracking-wide">8K Ultra Render</span>
        </div>
        <p className="text-[10px] text-slate-400 font-mono mt-0.5">Spatial Property Walkthroughs</p>
      </div>
    </div>
  );
}

