'use client';

import { useState, useMemo } from 'react';
import { Search, Filter, Download, ArrowUpDown, ChevronDown } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { LeadRowActions } from '../leads/LeadRowActions';

interface ModalLeadsTableClientProps {
  initialLeads: any[];
}

export function ModalLeadsTableClient({ initialLeads }: ModalLeadsTableClientProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');

  // Filtered and searched leads
  const filteredLeads = useMemo(() => {
    return initialLeads.filter((lead) => {
      const matchesSearch =
        searchTerm === '' ||
        lead.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (lead.projectDescription || lead.message || '')
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
      const matchesService = serviceFilter === 'all' || lead.serviceInterest === serviceFilter;

      return matchesSearch && matchesStatus && matchesService;
    });
  }, [initialLeads, searchTerm, statusFilter, serviceFilter]);

  // Export CSV
  const handleExportCSV = () => {
    if (filteredLeads.length === 0) return;

    const headers = ['Name', 'Email', 'Phone', 'Service Interest', 'Budget', 'Description', 'Status', 'Date'];
    const rows = filteredLeads.map((lead) => [
      `"${(lead.name || '').replace(/"/g, '""')}"`,
      `"${(lead.email || '').replace(/"/g, '""')}"`,
      `"${(lead.phone || '').replace(/"/g, '""')}"`,
      `"${(lead.serviceInterest || '').replace(/"/g, '""')}"`,
      `"${(lead.budgetRange || lead.budget || '').replace(/"/g, '""')}"`,
      `"${(lead.projectDescription || lead.message || '').replace(/"/g, '""')}"`,
      `"${lead.status || ''}"`,
      `"${formatDate(lead.createdAt)}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `vantaframe-modal-leads-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const services = Array.from(new Set(initialLeads.map((l) => l.serviceInterest).filter(Boolean)));

  return (
    <div className="space-y-4">
      {/* Search and Filters Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="flex flex-1 flex-col sm:flex-row gap-2.5">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by prospect name, email, or brief..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#080D1C] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#080D1C] border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-[#8B35FF]"
            >
              <option value="all">All Statuses</option>
              <option value="new">New / Uncontacted</option>
              <option value="contacted">Contacted</option>
              <option value="reviewing">Reviewing</option>
              <option value="qualified">Qualified</option>
              <option value="proposal_sent">Proposal Sent</option>
              <option value="won">Won / Closed</option>
              <option value="lost">Lost</option>
            </select>

            {/* Service Filter */}
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="bg-[#080D1C] border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-[#8B35FF]"
            >
              <option value="all">All Services</option>
              {services.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Export CSV Button */}
        <button
          onClick={handleExportCSV}
          disabled={filteredLeads.length === 0}
          className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 flex items-center justify-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-[#12BFFF]" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Main Table */}
      <div className="bg-[#101728] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0A0F1D] border-b border-white/10 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Visitor Name &amp; Email</th>
                <th className="py-3.5 px-4">Service Interest</th>
                <th className="py-3.5 px-4">Budget Range</th>
                <th className="py-3.5 px-4">Project Brief</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Captured At</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    {searchTerm || statusFilter !== 'all' || serviceFilter !== 'all'
                      ? 'No modal leads match your search criteria.'
                      : 'No welcome modal leads recorded yet. When visitors submit the popup modal, they will immediately appear here.'}
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead: any) => (
                  <tr key={lead._id.toString()} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 font-semibold text-white">
                      <div>{lead.name}</div>
                      <div className="text-[11px] text-slate-400 font-normal mt-0.5">{lead.email}</div>
                      {lead.phone && <div className="text-[10px] text-slate-500 mt-0.5">{lead.phone}</div>}
                    </td>
                    <td className="py-4 px-4 text-slate-300">
                      <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-slate-200">
                        {lead.serviceInterest}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-300">
                      <span className="text-[#12BFFF] font-bold text-xs">
                        {lead.budgetRange || lead.budget || 'Flexible'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-300 max-w-xs">
                      <div className="text-xs text-slate-200 truncate font-normal">
                        {lead.projectDescription || lead.message}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          lead.status === 'new'
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                            : lead.status === 'qualified' || lead.status === 'won'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : lead.status === 'contacted'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-400 text-[11px]">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <LeadRowActions
                        id={lead._id.toString()}
                        currentStatus={lead.status}
                        notesCount={lead.internalNotes?.length || 0}
                        initialLead={{
                          name: lead.name,
                          email: lead.email,
                          phone: lead.phone,
                          serviceInterest: lead.serviceInterest,
                          budgetRange: lead.budgetRange || lead.budget,
                          projectDescription: lead.projectDescription || lead.message,
                        }}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

