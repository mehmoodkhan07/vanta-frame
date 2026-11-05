export const dynamic = 'force-dynamic';
import { connectToDatabase, PortfolioCategory, Industry, Service, MediaAsset } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { CreateProjectForm } from './CreateProjectForm';

export default async function NewProjectPage() {
  await requireAuth('portfolio:create');
  await connectToDatabase();

  const [categories, industries, services, media] = await Promise.all([
    PortfolioCategory.find({ status: 'active' }).lean(),
    Industry.find({ status: 'active' }).lean(),
    Service.find({ status: 'published', isDeleted: { $ne: true } }).lean(),
    MediaAsset.find({ status: 'active' }).sort({ uploadedAt: -1 }).limit(20).lean(),
  ]);

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Publish New Portfolio Project
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Add an AI ad, product commercial, creator reel, or architectural film to the studio archive
        </p>
      </div>

      <CreateProjectForm
        categories={categories.map((c: any) => ({ id: c._id.toString(), name: c.name }))}
        industries={industries.map((i: any) => ({ id: i._id.toString(), name: i.name }))}
        services={services.map((s: any) => ({ id: s._id.toString(), name: s.name }))}
        media={media.map((m: any) => ({ id: m._id.toString(), url: m.secureUrl, altText: m.altText }))}
      />
    </div>
  );
}

