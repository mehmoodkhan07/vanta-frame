import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IService extends Document {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  audience: string[];
  deliverables: Array<{ title: string; description: string; sortOrder: number }>;
  processSteps: Array<{ title: string; description: string; sortOrder: number }>;
  coverMediaId?: mongoose.Types.ObjectId | null;
  relatedProjectIds: mongoose.Types.ObjectId[];
  faqIds: mongoose.Types.ObjectId[];
  iconKey?: string | null;
  status: 'draft' | 'published' | 'archived';
  sortOrder: number;
  seo: {
    title?: string;
    description?: string;
    ogMediaId?: mongoose.Types.ObjectId | null;
  };
  createdAt: Date;
  updatedAt: Date;
  createdBy?: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
  isDeleted: boolean;
  deletedAt?: Date | null;
}

const ServiceSchema = new Schema<IService>(
  {
    name: { type: String, required: true, trim: true, maxlength: 90 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, required: true, maxlength: 220, trim: true },
    description: { type: String, default: '' },
    audience: [{ type: String, trim: true }],
    deliverables: [
      {
        title: { type: String, required: true },
        description: { type: String, default: '' },
        sortOrder: { type: Number, default: 0 },
      },
    ],
    processSteps: [
      {
        title: { type: String, required: true },
        description: { type: String, default: '' },
        sortOrder: { type: Number, default: 0 },
      },
    ],
    coverMediaId: { type: Schema.Types.ObjectId, ref: 'MediaAsset', default: null },
    relatedProjectIds: [{ type: Schema.Types.ObjectId, ref: 'PortfolioProject' }],
    faqIds: [{ type: Schema.Types.ObjectId, ref: 'FAQ' }],
    iconKey: { type: String, default: null },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'draft', index: true },
    sortOrder: { type: Number, default: 0, index: true },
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

ServiceSchema.index({ status: 1, sortOrder: 1 });
ServiceSchema.index({ status: 1, updatedAt: -1 });

export const Service: Model<IService> =
  mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);
