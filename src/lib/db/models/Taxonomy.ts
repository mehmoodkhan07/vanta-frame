import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPortfolioCategory extends Document {
  name: string;
  slug: string;
  key: string;
  description?: string | null;
  sortOrder: number;
  status: 'active' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

const PortfolioCategorySchema = new Schema<IPortfolioCategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    key: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: null },
    sortOrder: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'archived'], default: 'active', index: true },
  },
  { timestamps: true }
);

export const PortfolioCategory: Model<IPortfolioCategory> =
  mongoose.models.PortfolioCategory || mongoose.model<IPortfolioCategory>('PortfolioCategory', PortfolioCategorySchema);

export interface IIndustry extends Document {
  name: string;
  slug: string;
  sortOrder: number;
  status: 'active' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

const IndustrySchema = new Schema<IIndustry>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    sortOrder: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'archived'], default: 'active', index: true },
  },
  { timestamps: true }
);

export const Industry: Model<IIndustry> =
  mongoose.models.Industry || mongoose.model<IIndustry>('Industry', IndustrySchema);
