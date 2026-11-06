'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  updateLeadStatusAction,
  addLeadNoteAction,
  deleteLeadAction,
  updateLeadAction,
} from '@/lib/actions/adminActions';
import { MessageSquarePlus, Trash2, Edit3, Loader2, X, Check } from 'lucide-react';

interface LeadRowActionsProps {
  id: string;
  currentStatus: string;
  notesCount: number;
  initialLead?: {
    name?: string;
    email?: string;
    phone?: string;
    serviceInterest?: string;
    budgetRange?: string;
    projectDescription?: string;
  };
}

export function LeadRowActions({ id, currentStatus, notesCount, initialLead }: LeadRowActionsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [noteBody, setNoteBody] = useState('');
  const [editData, setEditData] = useState({
    name: initialLead?.name || '',
    email: initialLead?.email || '',
    phone: initialLead?.phone || '',
    serviceInterest: initialLead?.serviceInterest || 'AI Advertisement Production',
    budgetRange: initialLead?.budgetRange || '$2,500 - $5,000',
    projectDescription: initialLead?.projectDescription || '',
    status: currentStatus,
  });
  const [errorMsg, setErrorMsg] = useState('');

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

  const handleUpdateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const res = await updateLeadAction(id, editData);
    setLoading(false);

    if (res.success) {
      setShowEditModal(false);
      router.refresh();
    } else {
      setErrorMsg(res.error || 'Failed to update lead');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to permanently delete this lead?')) return;
    setLoading(true);
    await deleteLeadAction(id);
    setLoading(false);
    router.refresh();
  };

  return (
    <>
      <div className="flex items-center justify-end space-x-2">
        {/* Quick Status Dropdown */}
        <select
          value={currentStatus}
          onChange={(e) => handleStatusChange(e.target.value)}
          disabled={loading}
          className="px-2.5 py-1 rounded-lg bg-[#090D1A] border border-white/10 text-white text-[11px] focus:outline-none focus:border-[#5878FF]"
        >
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="reviewing">Reviewing</option>
          <option value="qualified">Qualified</option>
          <option value="proposal_sent">Proposal Sent</option>
          <option value="won">Won / Closed</option>
          <option value="lost">Lost</option>
          <option value="spam">Spam</option>
          <option value="archived">Archived</option>
        </select>

        {/* Edit Button */}
        <button
          onClick={() => setShowEditModal(true)}
          disabled={loading}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-[#8B35FF]/20 text-slate-300 hover:text-[#C084FC] border border-white/5 transition-colors cursor-pointer"
          title="Edit Lead Information"
        >
          <Edit3 className="w-3.5 h-3.5" />
        </button>

        {/* Internal Note Button */}
        <button
          onClick={() => setShowNoteModal(true)}
          disabled={loading}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition-colors relative cursor-pointer"
          title="Add Internal Team Note"
        >
          <MessageSquarePlus className="w-3.5 h-3.5" />
          {notesCount > 0 && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#12BFFF] text-black text-[9px] font-black flex items-center justify-center">
              {notesCount}
            </span>
          )}
        </button>

        {/* Delete Button */}
        <button
          onClick={handleDelete}
          disabled={loading}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-500 hover:text-red-400 border border-white/5 transition-colors disabled:opacity-50 cursor-pointer"
          title="Delete Lead Record"
        >
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Edit Lead Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-[#090D1C] rounded-3xl border border-white/20 shadow-2xl p-6 sm:p-8 space-y-4 text-left max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">Edit Prospect Lead</h3>
                <p className="text-xs text-slate-400">Update visitor contact details, interest, and scope</p>
              </div>
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleUpdateLead} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Visitor Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={editData.phone}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                    Budget Range
                  </label>
                  <input
                    type="text"
                    value={editData.budgetRange}
                    onChange={(e) => setEditData({ ...editData, budgetRange: e.target.value })}
                    className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Service Interest
                </label>
                <input
                  type="text"
                  value={editData.serviceInterest}
                  onChange={(e) => setEditData({ ...editData, serviceInterest: e.target.value })}
                  className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Project Description / Brief
                </label>
                <textarea
                  rows={3}
                  value={editData.projectDescription}
                  onChange={(e) => setEditData({ ...editData, projectDescription: e.target.value })}
                  className="w-full bg-[#101728] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#8B35FF] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl btn-gradient-primary text-white text-xs font-bold flex items-center gap-1.5 shadow-lg disabled:opacity-50"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save Lead</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Internal Team Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-md bg-[#090D1C] rounded-3xl border border-white/20 shadow-2xl p-6 space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <MessageSquarePlus className="w-4 h-4 text-[#12BFFF]" />
                Add Internal Lead Note
              </h3>
              <button
                type="button"
                onClick={() => setShowNoteModal(false)}
                className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <form onSubmit={handleAddNote} className="space-y-4">
              <textarea
                required
                rows={4}
                value={noteBody}
                onChange={(e) => setNoteBody(e.target.value)}
                placeholder="Write private team notes (e.g. Discussed budget on call, sending deck tomorrow)..."
                className="w-full bg-[#101728] border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF] resize-none"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNoteModal(false)}
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading || !noteBody.trim()}
                  className="px-4 py-2 rounded-xl btn-gradient-primary text-white text-xs font-bold flex items-center gap-1.5 shadow-lg disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                  <span>Save Note</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
