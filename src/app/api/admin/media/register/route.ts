import { NextRequest, NextResponse } from 'next/server';
import { requireAuth, logAuditEvent } from '@/lib/auth';
import { connectToDatabase, MediaAsset } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth('media:upload');
    const body = await req.json();

    const {
      providerAssetId,
      publicId,
      secureUrl,
      resourceType,
      format,
      bytes,
      width,
      height,
      durationSeconds,
      posterUrl,
      altText,
      folder,
    } = body;

    if (!providerAssetId || !publicId || !secureUrl || !resourceType || !format || !bytes) {
      return NextResponse.json(
        { success: false, message: 'Missing required media metadata parameters.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const asset = await MediaAsset.create({
      provider: 'cloudinary',
      providerAssetId,
      publicId,
      secureUrl,
      resourceType,
      format,
      bytes,
      width: width || null,
      height: height || null,
      durationSeconds: durationSeconds || null,
      posterUrl: posterUrl || null,
      altText: altText || 'VantaFrame media asset',
      folder: folder || 'vantaframe',
      uploadStatus: 'ready',
      uploadedBy: user.id,
      uploadedAt: new Date(),
      status: 'active',
    });

    await logAuditEvent({
      action: 'media.upload',
      actorUserId: user.id,
      actorEmail: user.email,
      actorRole: user.role,
      entityType: 'MediaAsset',
      entityId: asset._id.toString(),
      metadata: { publicId, format, resourceType, bytes },
    });

    return NextResponse.json({
      success: true,
      asset: {
        id: asset._id.toString(),
        publicId: asset.publicId,
        secureUrl: asset.secureUrl,
        resourceType: asset.resourceType,
        format: asset.format,
        bytes: asset.bytes,
        altText: asset.altText,
      },
    });
  } catch (error: any) {
    console.error('Media asset register error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to save media metadata.' },
      { status: 500 }
    );
  }
}
