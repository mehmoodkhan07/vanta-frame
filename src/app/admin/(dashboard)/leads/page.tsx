import { connectToDatabase, Lead } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { formatDate } from '@/lib/utils';
import { LeadRowActions } from './LeadRowActions';

export const dynamic = 'force-dynamic';

export default async function AdminLeadsPage() {
  await requireAuth('leads:read');
  await connectToDatabase();

  const leads = await Lead.find().sort({ createdAt: -1 }).lean();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Client Inquiries & Briefs
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Review incoming project requests, update pipeline status, and maintain private internal notes
        </p>
      </div>

      <div className="bg-[#101728] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0A0F1D] border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Prospect & Company</th>
                <th className="py-3.5 px-4">Interest & Scope</th>
                <th className="py-3.5 px-4">Budget & Timeline</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Received</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No inquiries received yet. Submissions from the public contact form appear here.
                  </td>
                </tr>
              ) : (
                leads.map((lead: any) => (
                  <tr key={lead._id.toString()} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 font-semibold text-white">
                      <div>{lead.name}</div>
                      <div className="text-[11px] text-slate-400 font-normal mt-0.5">
                        {lead.email} {lead.company && `• ${lead.company}`}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-300">
                      <div className="font-medium text-white">{lead.serviceInterest}</div>
                      <div className="text-[11px] text-slate-400 max-w-xs truncate mt-0.5">
                        {lead.message}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-400 text-[11px]">
                      <div>{lead.budgetRange || 'Not specified'}</div>
                      <div className="text-slate-500">{lead.timeline || 'Flexible'}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          lead.status === 'new'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : lead.status === 'qualified'
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-400 text-[11px]">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <LeadRowActions
                        id={lead._id.toString()}
                        currentStatus={lead.status}
                        notesCount={lead.internalNotes?.length || 0}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
