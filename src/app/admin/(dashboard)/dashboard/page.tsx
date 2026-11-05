import {
  connectToDatabase,
  PortfolioProject,
  Lead,
  Service,
  MediaAsset,
  AuditLog,
} from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import Link from 'next/link';
import {
  FolderKanban,
  Inbox,
  Layers,
  Film,
  ArrowUpRight,
  TrendingUp,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { formatDate } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const user = await requireAuth();
  await connectToDatabase();

  const [
    totalProjects,
    publishedProjects,
    totalLeads,
    newLeads,
    totalServices,
    totalMedia,
    recentLeads,
    recentAudits,
  ] = await Promise.all([
    PortfolioProject.countDocuments({ isDeleted: { $ne: true } }),
    PortfolioProject.countDocuments({ status: 'published', isDeleted: { $ne: true } }),
    Lead.countDocuments(),
    Lead.countDocuments({ status: 'new' }),
    Service.countDocuments({ isDeleted: { $ne: true } }),
    MediaAsset.countDocuments({ status: 'active' }),
    Lead.find().sort({ createdAt: -1 }).limit(5).lean(),
    AuditLog.find().sort({ createdAt: -1 }).limit(6).lean(),
  ]);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Studio Command Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Welcome back, {user.name} ({user.role})
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/admin/work/new"
            className="px-4 py-2 rounded-xl bg-[#5878FF] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-lg shadow-[#5878FF]/20 transition-all flex items-center space-x-1.5"
          >
            <span>+ New Portfolio Project</span>
          </Link>
          <Link
            href="/admin/media"
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-semibold border border-white/10 transition-colors"
          >
            Upload Media
          </Link>
        </div>
      </div>

      {/* Real MongoDB Database Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-[#101728] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Portfolio Projects</span>
            <FolderKanban className="w-4 h-4 text-[#5878FF]" />
          </div>
          <div className="text-3xl font-black text-white">{publishedProjects} <span className="text-sm font-normal text-slate-500">/ {totalProjects} total</span></div>
          <div className="text-[11px] text-slate-400">Live on public website</div>
        </div>

        <div className="p-6 rounded-2xl bg-[#101728] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Client Inquiries</span>
            <Inbox className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-white">{newLeads} <span className="text-sm font-normal text-slate-500">new / {totalLeads} total</span></div>
          <div className="text-[11px] text-emerald-400 font-medium">Awaiting studio review</div>
        </div>

        <div className="p-6 rounded-2xl bg-[#101728] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Core Disciplines</span>
            <Layers className="w-4 h-4 text-[#35C7D5]" />
          </div>
          <div className="text-3xl font-black text-white">{totalServices}</div>
          <div className="text-[11px] text-slate-400">Active agency capabilities</div>
        </div>

        <div className="p-6 rounded-2xl bg-[#101728] border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Cloudinary Media</span>
            <Film className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-3xl font-black text-white">{totalMedia}</div>
          <div className="text-[11px] text-slate-400">Tracked CDN assets</div>
        </div>
      </div>

      {/* Two Column Section: Recent Leads & Real-time Audit Trail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inquiries */}
        <div className="p-6 rounded-2xl bg-[#101728] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recent Client Leads</h3>
            <Link
              href="/admin/leads"
              className="text-xs font-semibold text-[#5878FF] hover:underline"
            >
              View All
            </Link>
          </div>

          {recentLeads.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No leads received yet.</p>
          ) : (
            <div className="space-y-3">
              {recentLeads.map((lead: any) => (
                <div
                  key={lead._id.toString()}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-white">{lead.name}</div>
                    <div className="text-slate-400 text-[11px]">{lead.company || lead.email} • {lead.serviceInterest}</div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                        lead.status === 'new'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {lead.status}
                    </span>
                    <div className="text-[10px] text-slate-500 mt-1">{formatDate(lead.createdAt)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Audit Activity */}
        <div className="p-6 rounded-2xl bg-[#101728] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Security & Audit History</h3>
            <Link
              href="/admin/audit"
              className="text-xs font-semibold text-[#5878FF] hover:underline"
            >
              Full Log
            </Link>
          </div>

          {recentAudits.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No audit logs recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {recentAudits.map((log: any) => (
                <div
                  key={log._id.toString()}
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-start space-x-3 text-xs"
                >
                  <ShieldCheck className="w-4 h-4 text-[#5878FF] shrink-0 mt-0.5" />
                  <div className="flex-1 overflow-hidden">
                    <div className="text-slate-200 font-mono text-[11px] truncate">
                      {log.action}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Actor: {log.actorEmail || 'System'} • {formatDate(log.createdAt)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
