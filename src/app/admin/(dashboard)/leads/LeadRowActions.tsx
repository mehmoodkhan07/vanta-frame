'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  updateLeadStatusAction,
  addLeadNoteAction,
  deleteLeadAction,
} from '@/lib/actions/adminActions';
import { MessageSquarePlus, Trash2, Check, Loader2 } from 'lucide-react';

interface LeadRowActionsProps {
  id: string;
  currentStatus: string;
  notesCount: number;
}

export function LeadRowActions({ id, currentStatus, notesCount }: LeadRowActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [noteBody, setNoteBody] = useState('');

  const handleStatusChange = async (newStatus: string) => {
    setLoading(true);
    await updateLeadStatusAction(id, newStatus);
    setLoading(false);
    router.refresh();
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) return;

    setLoading(true);
    await addLeadNoteAction(id, noteBody);
    setNoteBody('');
    setShowNoteModal(false);
    setLoading(false);
    router.refresh();
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to permanently delete this lead?')) return;
    setLoading(true);
    await deleteLeadAction(id);
    setLoading(false);
    router.refresh();
  };

  return (
    <div className="flex items-center justify-end space-x-2">
      {/* Quick Status Dropdown */}
      <select
        value={currentStatus}
        onChange={(e) => handleStatusChange(e.target.value)}
        disabled={loading}
        className="px-2.5 py-1 rounded-lg bg-[#090D1A] border border-white/10 text-white text-[11px] focus:outline-none focus:border-[#5878FF]"
      >
        <option value="new">New</option>
        <option value="reviewing">Reviewing</option>
        <option value="qualified">Qualified</option>
        <option value="proposal_sent">Proposal Sent</option>
        <option value="won">Won (Client)</option>
        <option value="lost">Lost</option>
        <option value="spam">Spam</option>
      </select>

      {/* Internal Note Trigger */}
      <button
        onClick={() => setShowNoteModal(true)}
        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition-colors relative"
        title="Add Private Team Note"
      >
        <MessageSquarePlus className="w-3.5 h-3.5" />
        {notesCount > 0 && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#5878FF] text-white text-[9px] flex items-center justify-center font-bold">
            {notesCount}
          </span>
        )}
      </button>

      {/* Delete Lead */}
      <button
        onClick={handleDelete}
        disabled={loading}
        className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-500 hover:text-red-400 border border-white/5 transition-colors disabled:opacity-50"
        title="Delete Inquiry"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>

      {/* Internal Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#101728] border border-white/10 rounded-2xl p-6 w-full max-w-md space-y-4 shadow-2xl text-left">
            <h3 className="text-sm font-bold text-white">Add Private Staff Note</h3>
            <p className="text-xs text-slate-400">
              Private to studio producers. Never visible to the public or client.
            </p>
            <form onSubmit={handleAddNote} className="space-y-4">
              <textarea
                required
                rows={4}
                value={noteBody}
                onChange={(e) => setNoteBody(e.target.value)}
                placeholder="Called prospect regarding video brief. Scheduled Zoom discovery for Thursday..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#090D1A] border border-white/10 text-white text-xs focus:outline-none focus:border-[#5878FF] resize-none"
              />
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowNoteModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || !noteBody.trim()}
                  className="px-4 py-2 rounded-xl bg-[#5878FF] hover:bg-[#4F46E5] text-white text-xs font-semibold flex items-center space-x-1.5 disabled:opacity-50"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save Note</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
