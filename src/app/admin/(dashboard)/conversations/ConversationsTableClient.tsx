'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  Bot,
  User,
  CheckCircle,
  Calendar,
  MessageSquare,
  X,
  Eye,
  Filter,
  Sparkles,
  Trash2,
  Loader2,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { formatDate } from '@/lib/utils';
import { deleteConversationAction } from '@/lib/actions/adminActions';

interface ConversationItem {
  _id: string;
  sessionId: string;
  visitorName?: string;
  visitorEmail?: string;
  visitorPhone?: string;
  leadGenerated?: boolean;
  lastMessageAt: string;
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
  }>;
}

interface ConversationsTableClientProps {
  initialConversations: ConversationItem[];
}

export function ConversationsTableClient({ initialConversations }: ConversationsTableClientProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [leadFilter, setLeadFilter] = useState<'all' | 'converted' | 'unconverted'>('all');
  const [activeModalConversation, setActiveModalConversation] = useState<ConversationItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, name?: string) => {
    if (!confirm(`Delete chat transcript for "${name || 'Visitor'}"? This action cannot be undone.`)) return;
    setDeletingId(id);
    const res = await deleteConversationAction(id);
    setDeletingId(null);
    if (res.success) {
      if (activeModalConversation?._id === id) {
        setActiveModalConversation(null);
      }
      router.refresh();
    } else {
      alert(res.error || 'Failed to delete conversation');
    }
  };

  const filteredConversations = useMemo(() => {
    return initialConversations.filter((c) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !searchTerm ||
        c.sessionId.toLowerCase().includes(term) ||
        (c.visitorName && c.visitorName.toLowerCase().includes(term)) ||
        (c.visitorEmail && c.visitorEmail.toLowerCase().includes(term)) ||
        c.messages.some((m) => m.content.toLowerCase().includes(term));

      const matchesFilter =
        leadFilter === 'all' ||
        (leadFilter === 'converted' && c.leadGenerated) ||
        (leadFilter === 'unconverted' && !c.leadGenerated);

      return matchesSearch && matchesFilter;
    });
  }, [initialConversations, searchTerm, leadFilter]);

  return (
    <div className="space-y-4">
      {/* Search and Filters Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="flex flex-1 flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search chat sessions by message text, visitor name, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#080D1C] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
            />
          </div>

          <select
            value={leadFilter}
            onChange={(e) => setLeadFilter(e.target.value as any)}
            className="bg-[#080D1C] border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-[#8B35FF]"
          >
            <option value="all">All Chat Sessions</option>
            <option value="converted">Leads Captured Only</option>
            <option value="unconverted">Inquiries / Unconverted</option>
          </select>
        </div>

        <div className="text-xs text-slate-400">
          Showing <span className="font-bold text-white">{filteredConversations.length}</span> of {initialConversations.length}
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-[#101728] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0A0F1D] border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Visitor Identity</th>
                <th className="py-3.5 px-4">Last Exchanged Message</th>
                <th className="py-3.5 px-4">Total Messages</th>
                <th className="py-3.5 px-4">CRM Status</th>
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredConversations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No chat records match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredConversations.map((c) => {
                  const lastMsg = c.messages?.[c.messages.length - 1];
                  return (
                    <tr key={c._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-4 font-semibold text-white">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-[#8B35FF]/20 flex items-center justify-center text-[#C084FC]">
                            <User className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div>{c.visitorName || 'Anonymous Visitor'}</div>
                            <div className="text-[10px] text-slate-500 font-mono truncate max-w-[120px]">
                              {c.visitorEmail || c.sessionId}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 text-slate-300 max-w-xs">
                        <div className="text-xs text-slate-200 truncate">
                          {lastMsg ? lastMsg.content : 'No messages'}
                        </div>
                      </td>

                      <td className="py-4 px-4 text-slate-300">
                        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold">
                          {c.messages?.length || 0} msgs
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        {c.leadGenerated ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                            <CheckCircle className="w-3 h-3" /> Lead Won
                          </span>
                        ) : (
                          <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold text-slate-400 bg-white/5">
                            Conversing
                          </span>
                        )}
                      </td>

                      <td className="py-4 px-4 text-slate-400 text-[11px] whitespace-nowrap">
                        {formatDate(c.lastMessageAt)}
                      </td>

                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            type="button"
                            onClick={() => setActiveModalConversation(c)}
                            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#8B35FF]/30 to-[#6366F1]/30 hover:from-[#8B35FF] hover:to-[#6366F1] text-white border border-[#8B35FF]/40 text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Read Chat</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(c._id, c.visitorName)}
                            disabled={deletingId === c._id}
                            className="p-1.5 rounded-xl bg-white/5 hover:bg-red-500/20 text-slate-500 hover:text-red-400 border border-white/5 transition-colors disabled:opacity-50 cursor-pointer"
                            title="Delete Conversation"
                          >
                            {deletingId === c._id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Complete Chat Transcript Reader Modal */}
      {activeModalConversation && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl bg-[#090D1C] rounded-3xl border border-white/20 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            {/* Modal Header */}
            <div className="p-5 bg-gradient-to-r from-[#10172A] to-[#090D1C] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#8B35FF] to-[#12BFFF] p-0.5 flex items-center justify-center">
                  <div className="w-full h-full bg-[#050711] rounded-[14px] flex items-center justify-center">
                    <Bot className="w-5 h-5 text-[#12BFFF]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    {activeModalConversation.visitorName || 'Visitor'}
                    {activeModalConversation.visitorEmail && (
                      <span className="text-xs font-normal text-slate-400">
                        • {activeModalConversation.visitorEmail}
                      </span>
                    )}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-mono">
                    Session: {activeModalConversation.sessionId}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalConversation(null)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Transcript Scroll Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
              {activeModalConversation.messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 text-xs sm:text-sm ${
                    m.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {m.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-xl bg-[#8B35FF]/20 border border-[#8B35FF]/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4 text-[#C084FC]" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'btn-gradient-primary text-white rounded-tr-xs'
                        : 'bg-[#101728] border border-white/10 text-slate-200 rounded-tl-xs'
                    }`}
                  >
                    <div className="text-[10px] font-bold opacity-75 uppercase tracking-wider mb-1">
                      {m.role === 'user' ? 'Visitor' : 'VantaFrame AI'}
                    </div>
                    {m.content}
                  </div>

                  {m.role === 'user' && (
                    <div className="w-7 h-7 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4 text-slate-300" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 bg-[#070B16] border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>Recorded: {formatDate(activeModalConversation.lastMessageAt)}</span>
              <button
                type="button"
                onClick={() => setActiveModalConversation(null)}
                className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold"
              >
                Close Transcript
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

