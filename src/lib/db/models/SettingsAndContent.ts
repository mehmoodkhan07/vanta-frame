import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITestimonial extends Document {
  name: string;
  role?: string | null;
  company?: string | null;
  quote: string;
  avatarMediaId?: mongoose.Types.ObjectId | null;
  relatedProjectId?: mongoose.Types.ObjectId | null;
  consentConfirmed: boolean;
  approvedBy?: mongoose.Types.ObjectId | null;
  status: 'draft' | 'published' | 'archived';
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: null },
    company: { type: String, default: null },
    quote: { type: String, required: true, trim: true },
    avatarMediaId: { type: Schema.Types.ObjectId, ref: 'MediaAsset', default: null },
    relatedProjectId: { type: Schema.Types.ObjectId, ref: 'PortfolioProject', default: null },
    consentConfirmed: { type: Boolean, default: true },
    approvedBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'published', index: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Testimonial: Model<ITestimonial> =
  mongoose.models.Testimonial || mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);

export interface IFAQ extends Document {
  question: string;
  answer: string;
  scope: 'global' | 'service';
  serviceId?: mongoose.Types.ObjectId | null;
  status: 'draft' | 'published' | 'archived';
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const FAQSchema = new Schema<IFAQ>(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    scope: { type: String, enum: ['global', 'service'], default: 'global', index: true },
    serviceId: { type: Schema.Types.ObjectId, ref: 'Service', default: null },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'published', index: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const FAQ: Model<IFAQ> =
  mongoose.models.FAQ || mongoose.model<IFAQ>('FAQ', FAQSchema);

export interface ISiteSettings extends Document {
  brandName: string;
  tagline: string;
  logoMediaId?: mongoose.Types.ObjectId | null;
  faviconMediaId?: mongoose.Types.ObjectId | null;
  contactEmail: string;
  phone?: string | null;
  locationLabel?: string | null;
  socialLinks: Array<{ platform: string; url: string; isVisible: boolean }>;
  headerNavigation: Array<{ label: string; href: string; sortOrder: number }>;
  footerGroups: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
  homepage: {
    heroTitle: string;
    heroSubtitle: string;
    featuredProjectIds: mongoose.Types.ObjectId[];
    showreelMediaId?: mongoose.Types.ObjectId | null;
    featuredServiceIds: mongoose.Types.ObjectId[];
  };
  defaultSeo: {
    title: string;
    description: string;
    ogMediaId?: mongoose.Types.ObjectId | null;
  };
  updatedAt: Date;
  updatedBy?: mongoose.Types.ObjectId;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SiteSettingsSchema = new Schema<any>(
  {
    _id: { type: String, default: 'global' },
    brandName: { type: String, default: 'VantaFrame Creative Studio' },
    tagline: { type: String, default: 'AI-Powered Advertising. Visual Content. Creative Growth.' },
    logoMediaId: { type: Schema.Types.ObjectId, ref: 'MediaAsset', default: null },
    faviconMediaId: { type: Schema.Types.ObjectId, ref: 'MediaAsset', default: null },
    contactEmail: { type: String, default: 'hello@vantaframe.studio' },
    phone: { type: String, default: '+1 (555) 019-2834' },
    locationLabel: { type: String, default: 'Los Angeles • New York • Global' },
    socialLinks: [
      {
        platform: { type: String, required: true },
        url: { type: String, required: true },
        isVisible: { type: Boolean, default: true },
      },
    ],
    headerNavigation: [
      {
        label: { type: String, required: true },
        href: { type: String, required: true },
        sortOrder: { type: Number, default: 0 },
      },
    ],
    footerGroups: [
      {
        title: { type: String, required: true },
        links: [{ label: { type: String, required: true }, href: { type: String, required: true } }],
      },
    ],
    homepage: {
      heroTitle: {
        type: String,
        default: 'High-Impact Visuals & AI Ads That Drive Explosive Brand Growth',
      },
      heroSubtitle: {
        type: String,
        default:
          'We craft cinematic commercials, hyper-converting AI advertisements, authority-building creator video edits, and luxury real estate property tours.',
      },
      featuredProjectIds: [{ type: Schema.Types.ObjectId, ref: 'PortfolioProject' }],
      showreelMediaId: { type: Schema.Types.ObjectId, ref: 'MediaAsset', default: null },
      featuredServiceIds: [{ type: Schema.Types.ObjectId, ref: 'Service' }],
    },
    defaultSeo: {
      title: {
        type: String,
        default: 'VantaFrame Creative Studio — AI Advertising & Video Production Agency',
      },
      description: {
        type: String,
        default:
          'VantaFrame is an elite creative studio producing cutting-edge AI advertisements, cinematic commercial videos, real estate tours, and viral social content.',
      },
      ogMediaId: { type: Schema.Types.ObjectId, ref: 'MediaAsset', default: null },
    },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings || mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);
