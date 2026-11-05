import { connectToDatabase, AuditLog } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { formatDate } from '@/lib/utils';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminAuditPage() {
  await requireAuth('audit:read');
  await connectToDatabase();

  const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100).lean();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Security & Mutation Audit Logs
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Append-only immutable record of all administrative logins, media uploads, and portfolio modifications
        </p>
      </div>

      <div className="bg-[#101728] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#0A0F1D] border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Timestamp (UTC)</th>
                <th className="py-3.5 px-4">Action</th>
                <th className="py-3.5 px-4">Actor</th>
                <th className="py-3.5 px-4">Target Entity</th>
                <th className="py-3.5 px-4 text-right">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500 font-sans">
                    No security audit logs recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((log: any) => (
                  <tr key={log._id.toString()} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                      {new Date(log.createdAt).toISOString()}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-white text-[11px]">
                      {log.action}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 text-[11px]">
                      {log.actorEmail || 'System'}
                      {log.actorRole && <span className="text-slate-500 ml-1">({log.actorRole})</span>}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 text-[11px]">
                      {log.entityType ? `${log.entityType} [${log.entityId || 'N/A'}]` : '—'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {log.outcome === 'success' ? (
                        <span className="inline-flex items-center space-x-1 text-emerald-400 text-[10px] font-bold uppercase">
                          <ShieldCheck className="w-3 h-3" />
                          <span>SUCCESS</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 text-red-400 text-[10px] font-bold uppercase">
                          <AlertTriangle className="w-3 h-3" />
                          <span>FAILED</span>
                        </span>
                      )}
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
