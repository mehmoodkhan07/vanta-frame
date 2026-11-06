export const dynamic = 'force-dynamic';

import { requireAuth } from '@/lib/auth';
import { connectToDatabase, Conversation } from '@/lib/db';
import { MessageSquare, Bot, User, CheckCircle, Calendar, Flag, Sparkles } from 'lucide-react';
import { ConversationsTableClient } from './ConversationsTableClient';

export default async function AdminConversationsPage() {
  await requireAuth('leads:read');
  await connectToDatabase();

  const conversations = await Conversation.find()
    .sort({ lastMessageAt: -1 })
    .limit(100)
    .lean();

  const totalConversations = await Conversation.countDocuments();
  const leadsGenerated = await Conversation.countDocuments({ leadGenerated: true });
  const conversionRate = totalConversations > 0 ? ((leadsGenerated / totalConversations) * 100).toFixed(1) : '0';

  const serializedConversations = JSON.parse(JSON.stringify(conversations));

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#8B35FF]/20 border border-[#8B35FF]/30 text-xs font-semibold text-[#C084FC] mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#12BFFF]" />
          <span>Real-Time Transcripts</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          AI Chatbot Conversations
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Review customer inquiries, automated qualification threads, and sales transcripts
        </p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-[#101728] border border-white/10 rounded-2xl p-5 shadow-lg">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Conversations</p>
          <p className="text-3xl font-black text-white mt-2">{totalConversations}</p>
        </div>
        <div className="bg-[#101728] border border-white/10 rounded-2xl p-5 shadow-lg">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Leads Converted</p>
          <p className="text-3xl font-black text-emerald-400 mt-2">{leadsGenerated}</p>
        </div>
        <div className="bg-[#101728] border border-white/10 rounded-2xl p-5 shadow-lg">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Conversion Rate</p>
          <p className="text-3xl font-black text-[#12BFFF] mt-2">{conversionRate}%</p>
        </div>
      </div>

      {/* Interactive Table with Search, Filter & Full Chat Reader Modal */}
      <ConversationsTableClient initialConversations={serializedConversations} />
    </div>
  );
}
