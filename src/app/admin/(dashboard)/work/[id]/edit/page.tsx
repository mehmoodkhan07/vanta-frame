export const dynamic = 'force-dynamic';

import { notFound } from 'next/navigation';
import { requireAuth } from '@/lib/auth';
import { connectToDatabase, PortfolioProject, PortfolioCategory, Industry, Service, MediaAsset } from '@/lib/db';
import { EditProjectForm } from './EditProjectForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAuth('portfolio:update');
  await connectToDatabase();

  const { id } = await params;
  const projectDoc = await PortfolioProject.findById(id).lean();

  if (!projectDoc || (projectDoc as any).isDeleted) {
    notFound();
  }

  const [categories, industries, services, media] = await Promise.all([
    PortfolioCategory.find({ status: 'active' }).lean(),
    Industry.find({ status: 'active' }).lean(),
    Service.find({ status: 'published', isDeleted: { $ne: true } }).lean(),
    MediaAsset.find({ status: 'active', uploadStatus: 'ready' }).limit(50).sort({ uploadedAt: -1 }).lean(),
  ]);

  const p = projectDoc as any;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Link
          href="/admin/work"
          className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Edit Portfolio Project</h1>
          <p className="text-sm text-slate-400">
            Modify project media, classification, tags, or publishing visibility
          </p>
        </div>
      </div>

      <EditProjectForm
        project={{
          id: p._id.toString(),
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt,
          description: p.description,
          contentType: p.contentType,
          categoryIds: (p.categoryIds || []).map((c: any) => c.toString()),
          industryIds: (p.industryIds || []).map((i: any) => i.toString()),
          serviceIds: (p.serviceIds || []).map((s: any) => s.toString()),
          posterMediaId: p.posterMediaId ? p.posterMediaId.toString() : null,
          clientDisplayName: p.clientDisplayName,
          isClientApproved: p.isClientApproved ?? true,
          isFeatured: p.isFeatured ?? false,
          status: p.status,
          platformTags: p.platformTags || [],
          deliverables: p.deliverables || [],
          resultLabel: p.results?.[0]?.label,
          resultValue: p.results?.[0]?.value,
        }}
        categories={categories.map((c: any) => ({ id: c._id.toString(), name: c.name }))}
        industries={industries.map((i: any) => ({ id: i._id.toString(), name: i.name }))}
        services={services.map((s: any) => ({ id: s._id.toString(), name: s.title }))}
        media={media.map((m: any) => ({
          id: m._id.toString(),
          url: m.secureUrl,
          altText: m.altText || m.originalFilename,
        }))}
      />
    </div>
  );
}
