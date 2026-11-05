import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IInternalNote {
  body: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
}

export interface ILead extends Document {
  leadNumber?: string;
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  website?: string | null;
  serviceInterest: string;
  projectType?: string | null;
  projectDescription?: string | null;
  budget?: string | null;
  budgetRange?: string | null;
  deadline?: string | null;
  timeline?: string | null;
  targetAudience?: string | null;
  deliverables?: string[];
  referenceLinks?: string[];
  message: string;
  source: string;
  sourcePath?: string | null;
  conversationId?: mongoose.Types.ObjectId | null;
  leadScore: number;
  leadTemperature: 'cold' | 'warm' | 'hot';
  scoreReasons?: string[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
  campaign?: {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
  };
  consent: {
    accepted: boolean;
    acceptedAt: Date;
  };
  status:
    | 'new'
    | 'contacted'
    | 'reviewing'
    | 'qualified'
    | 'proposal_sent'
    | 'won'
    | 'lost'
    | 'spam'
    | 'archived';
  assignedTo?: mongoose.Types.ObjectId | null;
  internalNotes: IInternalNote[];
  lastContactedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    leadNumber: { type: String, default: null },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: null, trim: true },
    company: { type: String, default: null, trim: true },
    website: { type: String, default: null, trim: true },
    serviceInterest: { type: String, required: true, trim: true },
    projectType: { type: String, default: null, trim: true },
    projectDescription: { type: String, default: null },
    budget: { type: String, default: null },
    budgetRange: { type: String, default: null },
    deadline: { type: String, default: null },
    timeline: { type: String, default: null },
    targetAudience: { type: String, default: null },
    deliverables: [{ type: String }],
    referenceLinks: [{ type: String }],
    message: { type: String, required: true, maxlength: 5000 },
    source: { type: String, default: 'website' },
    sourcePath: { type: String, default: '/' },
    conversationId: { type: Schema.Types.ObjectId, ref: 'Conversation', default: null },
    leadScore: { type: Number, default: 0, min: 0, max: 100 },
    leadTemperature: { type: String, enum: ['cold', 'warm', 'hot'], default: 'cold' },
    scoreReasons: [{ type: String }],
    priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
    campaign: {
      utmSource: { type: String, default: '' },
      utmMedium: { type: String, default: '' },
      utmCampaign: { type: String, default: '' },
    },
    consent: {
      accepted: { type: Boolean, required: true, default: true },
      acceptedAt: { type: Date, default: Date.now },
    },
    status: {
      type: String,
      enum: [
        'new',
        'contacted',
        'reviewing',
        'qualified',
        'proposal_sent',
        'won',
        'lost',
        'spam',
        'archived',
      ],
      default: 'new',
      index: true,
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    internalNotes: [
      {
        body: { type: String, required: true },
        createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    lastContactedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

LeadSchema.index({ status: 1, createdAt: -1 });
LeadSchema.index({ email: 1, createdAt: -1 });
LeadSchema.index({ serviceInterest: 1, createdAt: -1 });

export const Lead: Model<ILead> =
  mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);
