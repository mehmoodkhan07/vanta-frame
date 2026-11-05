import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMediaAsset extends Document {
  provider: 'cloudinary';
  providerAssetId: string;
  publicId: string;
  secureUrl: string;
  resourceType: 'image' | 'video' | 'raw';
  format: string;
  bytes: number;
  width?: number | null;
  height?: number | null;
  durationSeconds?: number | null;
  posterUrl?: string | null;
  altText: string;
  caption?: string | null;
  folder: string;
  uploadStatus: 'processing' | 'ready' | 'failed';
  usageRefs: Array<{
    entityType: string;
    entityId: mongoose.Types.ObjectId;
  }>;
  uploadedBy?: mongoose.Types.ObjectId;
  uploadedAt: Date;
  status: 'active' | 'archived' | 'deleted';
  createdAt: Date;
  updatedAt: Date;
}

const MediaAssetSchema = new Schema<IMediaAsset>(
  {
    provider: { type: String, default: 'cloudinary' },
    providerAssetId: { type: String, required: true, unique: true },
    publicId: { type: String, required: true, index: true },
    secureUrl: { type: String, required: true },
    resourceType: { type: String, enum: ['image', 'video', 'raw'], required: true, index: true },
    format: { type: String, required: true },
    bytes: { type: Number, required: true },
    width: { type: Number, default: null },
    height: { type: Number, default: null },
    durationSeconds: { type: Number, default: null },
    posterUrl: { type: String, default: null },
    altText: { type: String, default: '', trim: true },
    caption: { type: String, default: null },
    folder: { type: String, default: 'vantaframe' },
    uploadStatus: { type: String, enum: ['processing', 'ready', 'failed'], default: 'ready' },
    usageRefs: [
      {
        entityType: { type: String, required: true },
        entityId: { type: Schema.Types.ObjectId, required: true },
      },
    ],
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    uploadedAt: { type: Date, default: Date.now, index: true },
    status: { type: String, enum: ['active', 'archived', 'deleted'], default: 'active', index: true },
  },
  { timestamps: true }
);

MediaAssetSchema.index({ resourceType: 1, status: 1 });
MediaAssetSchema.index({ uploadedAt: -1 });

export const MediaAsset: Model<IMediaAsset> =
  mongoose.models.MediaAsset || mongoose.model<IMediaAsset>('MediaAsset', MediaAssetSchema);
