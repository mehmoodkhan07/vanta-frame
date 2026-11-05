import { connectToDatabase, Lead } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { ModalLeadsTableClient } from './ModalLeadsTableClient';
import { Sparkles, MessageSquare, TrendingUp } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminModalLeadsPage() {
  await requireAuth('leads:read');
  await connectToDatabase();

  // Specifically filter for source: 'Welcome Modal' or general modal captures
  const modalLeads = await Lead.find({
    source: { $in: ['Welcome Modal', 'modal', 'welcome_modal'] },
  })
    .sort({ createdAt: -1 })
    .lean();

  const serializedLeads = JSON.parse(JSON.stringify(modalLeads));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#8B35FF]/20 border border-[#8B35FF]/30 text-xs font-semibold text-[#C084FC] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#12BFFF]" />
            <span>Dedicated Pipeline</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Visitor Welcome Modal Leads
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Fast-capture prospects acquired through the high-converting homepage welcome modal
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300">
            Total Captured: <span className="font-bold text-white ml-1">{modalLeads.length}</span>
          </div>
        </div>
      </div>

      {/* Metrics Card Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#101728] border border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Total Modal Leads</p>
            <p className="text-2xl font-black text-white mt-1">{modalLeads.length}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#8B35FF]/20 border border-[#8B35FF]/30 flex items-center justify-center text-[#A855F7]">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#101728] border border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Pending Review</p>
            <p className="text-2xl font-black text-amber-400 mt-1">
              {modalLeads.filter((l: any) => l.status === 'new').length}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <MessageSquare className="w-5 h-5" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#101728] border border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Qualified Deals</p>
            <p className="text-2xl font-black text-emerald-400 mt-1">
              {modalLeads.filter((l: any) => ['qualified', 'won', 'proposal_sent'].includes(l.status)).length}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Interactive Client-Side Table (Search, Filter, Export) */}
      <ModalLeadsTableClient initialLeads={serializedLeads} />
    </div>
  );
}
