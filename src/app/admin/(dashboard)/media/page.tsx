import { connectToDatabase, MediaAsset } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { MediaUploadWidget } from './MediaUploadWidget';
import { MediaAssetGrid } from './MediaAssetGrid';

export const dynamic = 'force-dynamic';

export default async function AdminMediaPage() {
  await requireAuth('media:read');
  await connectToDatabase();

  const assets = await MediaAsset.find({ status: 'active' })
    .sort({ uploadedAt: -1 })
    .lean();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-white/10 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Cloudinary Media Library
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Secure signed media uploads, asset management, and project usage reference checks
        </p>
      </div>

      {/* Upload Widget */}
      <MediaUploadWidget />

      {/* Asset Grid */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">
          Stored CDN Assets ({assets.length})
        </h2>
        <MediaAssetGrid
          assets={assets.map((a: any) => ({
            id: a._id.toString(),
            publicId: a.publicId,
            secureUrl: a.secureUrl,
            resourceType: a.resourceType,
            format: a.format,
            bytes: a.bytes,
            altText: a.altText,
            uploadedAt: a.uploadedAt?.toISOString() || null,
          }))}
        />
      </div>
    </div>
  );
}
