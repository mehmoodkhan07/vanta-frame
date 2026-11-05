import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMediaItem {
  mediaAssetId: mongoose.Types.ObjectId;
  role: 'hero' | 'gallery' | 'before' | 'after' | 'thumbnail';
  label?: string | null;
  aspectRatio: '9:16' | '1:1' | '4:5' | '16:9' | 'other';
  sortOrder: number;
}

export interface IPortfolioProject extends Document {
  title: string;
  slug: string;
  excerpt: string;
  description: string;
  contentType:
    | 'ai_ad'
    | 'product_ad'
    | 'coach_edit'
    | 'consultant_edit'
    | 'real_estate_tour'
    | 'social_creative'
    | 'general_video'
    | 'other';
  categoryIds: mongoose.Types.ObjectId[];
  industryIds: mongoose.Types.ObjectId[];
  serviceIds: mongoose.Types.ObjectId[];
  mediaItems: IMediaItem[];
  posterMediaId?: mongoose.Types.ObjectId | null;
  platformTags: string[];
  deliverables: string[];
  clientDisplayName?: string | null;
  isClientApproved: boolean;
  results: Array<{ label: string; value: string; evidenceNote?: string }>;
  isFeatured: boolean;
  status: 'draft' | 'scheduled' | 'published' | 'archived';
  scheduledAt?: Date | null;
  publishedAt?: Date | null;
  seo: {
    title?: string;
    description?: string;
    ogMediaId?: mongoose.Types.ObjectId | null;
  };
  createdBy?: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
  isDeleted: boolean;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const MediaItemSchema = new Schema<IMediaItem>(
  {
    mediaAssetId: { type: Schema.Types.ObjectId, ref: 'MediaAsset', required: true },
    role: {
      type: String,
      enum: ['hero', 'gallery', 'before', 'after', 'thumbnail'],
      default: 'hero',
    },
    label: { type: String, default: null },
    aspectRatio: {
      type: String,
      enum: ['9:16', '1:1', '4:5', '16:9', 'other'],
      default: '16:9',
    },
    sortOrder: { type: Number, default: 0 },
  },
  { _id: false }
);

const PortfolioProjectSchema = new Schema<IPortfolioProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, required: true, maxlength: 240, trim: true },
    description: { type: String, default: '' },
    contentType: {
      type: String,
      enum: [
        'ai_ad',
        'product_ad',
        'coach_edit',
        'consultant_edit',
        'real_estate_tour',
        'social_creative',
        'general_video',
        'other',
      ],
      required: true,
      index: true,
    },
    categoryIds: [{ type: Schema.Types.ObjectId, ref: 'PortfolioCategory' }],
    industryIds: [{ type: Schema.Types.ObjectId, ref: 'Industry' }],
    serviceIds: [{ type: Schema.Types.ObjectId, ref: 'Service' }],
    mediaItems: [MediaItemSchema],
    posterMediaId: { type: Schema.Types.ObjectId, ref: 'MediaAsset', default: null },
    platformTags: [{ type: String, trim: true }],
    deliverables: [{ type: String, trim: true }],
    clientDisplayName: { type: String, default: null, trim: true },
    isClientApproved: { type: Boolean, default: false },
    results: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
        evidenceNote: { type: String, default: '' },
      },
    ],
    isFeatured: { type: Boolean, default: false, index: true },
    status: {
      type: String,
      enum: ['draft', 'scheduled', 'published', 'archived'],
      default: 'draft',
      index: true,
    },
    scheduledAt: { type: Date, default: null },
    publishedAt: { type: Date, default: null, index: true },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
      ogMediaId: { type: Schema.Types.ObjectId, ref: 'MediaAsset', default: null },
    },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

PortfolioProjectSchema.index({ status: 1, publishedAt: -1 });
PortfolioProjectSchema.index({ isFeatured: 1, status: 1, publishedAt: -1 });
PortfolioProjectSchema.index({ contentType: 1, status: 1, publishedAt: -1 });
PortfolioProjectSchema.index({ categoryIds: 1, status: 1 });
PortfolioProjectSchema.index({ industryIds: 1, status: 1 });
PortfolioProjectSchema.index({ serviceIds: 1, status: 1 });

export const PortfolioProject: Model<IPortfolioProject> =
  mongoose.models.PortfolioProject ||
  mongoose.model<IPortfolioProject>('PortfolioProject', PortfolioProjectSchema);
