import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  intent?: string;
  metadata?: Record<string, any>;
}

export interface IConversation extends Document {
  sessionId: string;
  visitorId?: string | null;
  visitorName?: string | null;
  visitorEmail?: string | null;
  leadId?: mongoose.Types.ObjectId | null;
  messages: IChatMessage[];
  detectedLanguage: string;
  currentIntent?: string | null;
  leadQualificationStage?: string | null;
  leadGenerated: boolean;
  status: 'active' | 'completed' | 'abandoned' | 'handed_off';
  summary?: string | null;
  flaggedForFollowUp: boolean;
  startedAt: Date;
  lastMessageAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ConversationSchema = new Schema<IConversation>(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    visitorId: { type: String, default: null },
    visitorName: { type: String, default: null },
    visitorEmail: { type: String, default: null },
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead', default: null },
    messages: [
      {
        role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        intent: { type: String, default: null },
        metadata: { type: Schema.Types.Mixed, default: {} },
      },
    ],
    detectedLanguage: { type: String, default: 'en' },
    currentIntent: { type: String, default: null },
    leadQualificationStage: { type: String, default: 'initial' },
    leadGenerated: { type: Boolean, default: false, index: true },
    status: {
      type: String,
      enum: ['active', 'completed', 'abandoned', 'handed_off'],
      default: 'active',
      index: true,
    },
    summary: { type: String, default: null },
    flaggedForFollowUp: { type: Boolean, default: false, index: true },
    startedAt: { type: Date, default: Date.now },
    lastMessageAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

ConversationSchema.index({ lastMessageAt: -1 });
ConversationSchema.index({ visitorEmail: 1 });

export const Conversation: Model<IConversation> =
  mongoose.models.Conversation ||
  mongoose.model<IConversation>('Conversation', ConversationSchema);

