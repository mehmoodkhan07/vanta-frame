export const dynamic = 'force-dynamic';

import { requireAuth } from '@/lib/auth';
import { connectToDatabase, Conversation } from '@/lib/db';
import { MessageSquare, Bot, User, CheckCircle, Calendar, Flag } from 'lucide-react';

export default async function AdminConversationsPage() {
  await requireAuth('leads:read');
  await connectToDatabase();

  const conversations = await Conversation.find()
    .sort({ lastMessageAt: -1 })
    .limit(50)
    .populate('leadId', 'leadNumber name email serviceInterest')
    .lean();

  const totalConversations = await Conversation.countDocuments();
  const leadsGenerated = await Conversation.countDocuments({ leadGenerated: true });
  const conversionRate = totalConversations > 0 ? ((leadsGenerated / totalConversations) * 100).toFixed(1) : '0';

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          AI Chatbot Conversations
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Review customer inquiries, automated qualification threads, and sales transcripts
        </p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-[#141C2E] border border-white/5 rounded-2xl p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Conversations</p>
          <p className="text-3xl font-black text-white mt-2">{totalConversations}</p>
        </div>
        <div className="bg-[#141C2E] border border-white/5 rounded-2xl p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Leads Converted</p>
          <p className="text-3xl font-black text-emerald-400 mt-2">{leadsGenerated}</p>
        </div>
        <div className="bg-[#141C2E] border border-white/5 rounded-2xl p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Conversion Rate</p>
          <p className="text-3xl font-black text-[#35C7D5] mt-2">{conversionRate}%</p>
        </div>
      </div>

      {/* Conversations List */}
      <div className="space-y-4">
        {conversations.length === 0 ? (
          <div className="bg-[#141C2E] border border-white/5 rounded-2xl p-12 text-center text-slate-400">
            <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30 text-[#5878FF]" />
            <p className="font-semibold text-white">No Chatbot Conversations Logged Yet</p>
            <p className="text-xs text-slate-500 mt-1">
              Conversations initiated on the public website floating widget will appear here in real-time.
            </p>
          </div>
        ) : (
          conversations.map((c: any) => (
            <div
              key={c._id.toString()}
              className="bg-[#141C2E] border border-white/5 rounded-2xl p-6 space-y-4 hover:border-white/10 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#5878FF]/10 border border-[#5878FF]/20 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-[#5878FF]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      {c.visitorName || 'Anonymous Visitor'}
                      {c.visitorEmail && (
                        <span className="text-xs font-normal text-slate-400">({c.visitorEmail})</span>
                      )}
                    </h3>
                    <p className="text-[11px] text-slate-500">Session ID: {c.sessionId}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  {c.leadGenerated && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5" /> Lead Captured
                    </span>
                  )}
                  <span className="text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(c.lastMessageAt).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-2">
                {(c.messages || []).map((m: any, idx: number) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl text-xs leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-[#5878FF]/10 text-slate-200 border border-[#5878FF]/20'
                        : 'bg-[#0B1020] text-slate-300 border border-white/5'
                    }`}
                  >
                    <span className="font-bold text-[10px] uppercase tracking-wider block mb-1 opacity-70">
                      {m.role === 'user' ? 'Visitor' : 'AI Assistant'}
                    </span>
                    {m.content}
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
