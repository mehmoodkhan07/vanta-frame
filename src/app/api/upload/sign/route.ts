import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { generateUploadSignature } from '@/lib/cloudinary';

export async function POST(req: NextRequest) {
  try {
    // Requires authenticated admin/editor with media:upload permission
    await requireAuth('media:upload');

    const body = await req.json().catch(() => ({}));
    const folder = body.folder || 'vantaframe';
    const resourceType = body.resourceType || 'auto';

    const signatureData = generateUploadSignature(folder, resourceType);

    return NextResponse.json({
      success: true,
      ...signatureData,
    });
  } catch (error: any) {
    console.error('Upload signature error:', error);
    const status = error.message?.includes('UNAUTHORIZED')
      ? 401
      : error.message?.includes('FORBIDDEN')
      ? 403
      : 500;
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Failed to generate upload signature',
      },
      { status }
    );
  }
}
