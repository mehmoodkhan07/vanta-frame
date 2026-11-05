import { connectToDatabase, PortfolioProject } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import Link from 'next/link';
import { Plus, Edit3, Trash2, Eye, Star } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { ProjectRowActions } from './ProjectRowActions';

export const dynamic = 'force-dynamic';

export default async function AdminWorkPage() {
  await requireAuth('portfolio:read');
  await connectToDatabase();

  const projects = await PortfolioProject.find({ isDeleted: { $ne: true } })
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Portfolio Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Create, edit, feature, publish, unpublish, and archive agency case studies
          </p>
        </div>

        <Link
          href="/admin/work/new"
          className="px-4 py-2.5 rounded-xl bg-[#5878FF] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-lg shadow-[#5878FF]/20 transition-all flex items-center space-x-1.5 shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Project Entry</span>
        </Link>
      </div>

      {/* Projects Table */}
      <div className="bg-[#101728] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0A0F1D] border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Title & Slug</th>
                <th className="py-3.5 px-4">Discipline</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Published Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {projects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No portfolio projects in database. Click &ldquo;New Project Entry&rdquo; to add one.
                  </td>
                </tr>
              ) : (
                projects.map((p: any) => (
                  <tr key={p._id.toString()} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 font-semibold text-white">
                      <div>{p.title}</div>
                      <div className="text-[11px] font-mono text-slate-500 font-normal mt-0.5">
                        /{p.slug}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-300">
                      <span className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-mono border border-white/5">
                        {p.contentType}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {p.isFeatured ? (
                        <span className="inline-flex items-center space-x-1 text-amber-400 text-xs font-semibold">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>Featured</span>
                        </span>
                      ) : (
                        <span className="text-slate-600 text-xs">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          p.status === 'published'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-400">
                      {formatDate(p.publishedAt)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <ProjectRowActions
                        id={p._id.toString()}
                        slug={p.slug}
                        status={p.status}
                        isFeatured={p.isFeatured}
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
