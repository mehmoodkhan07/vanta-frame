import { connectToDatabase, Service } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { ServiceTableActions } from './ServiceTableActions';
import { Layers } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminServicesPage() {
  await requireAuth('services:read');
  await connectToDatabase();

  const services = await Service.find({ isDeleted: { $ne: true } })
    .sort({ sortOrder: 1, createdAt: 1 })
    .lean();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Services & Capabilities Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Manage public service pages, structured deliverables, workflows, and visibility
        </p>
      </div>

      <div className="bg-[#101728] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0A0F1D] border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Service Name</th>
                <th className="py-3.5 px-4">Slug Route</th>
                <th className="py-3.5 px-4">Deliverables</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {services.map((s: any) => (
                <tr key={s._id.toString()} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4 font-semibold text-white">
                    <div>{s.name}</div>
                    <div className="text-[11px] text-slate-400 font-normal line-clamp-1 max-w-md mt-0.5">
                      {s.shortDescription}
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-slate-400 text-[11px]">
                    /services/{s.slug}
                  </td>
                  <td className="py-4 px-4 text-slate-300">
                    <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-[11px]">
                      {s.deliverables?.length || 0} items
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        s.status === 'published'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <ServiceTableActions
                      id={s._id.toString()}
                      service={{
                        id: s._id.toString(),
                        name: s.name,
                        slug: s.slug,
                        shortDescription: s.shortDescription,
                        description: s.description,
                        status: s.status,
                        sortOrder: s.sortOrder,
                        iconKey: s.iconKey,
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
