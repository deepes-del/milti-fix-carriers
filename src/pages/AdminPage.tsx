import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Download,
  Inbox,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Trash2,
} from 'lucide-react';
import type { PageRoute } from '../data/siteContent';
import {
  deleteEnquiry,
  type EnquiryRecord,
  type EnquiryStatus,
  type EnquiryType,
  exportEnquiriesToCsv,
  loadEnquiries,
  updateEnquiry,
} from '../types/enquiry';

interface AdminPageProps {
  onNavigate: (
    route: PageRoute,
    options?: { enquiryType?: 'Employer' | 'Job Seeker'; hash?: string }
  ) => void;
}

const STATUS_OPTIONS: EnquiryStatus[] = ['New', 'Reviewed', 'Contacted', 'Closed'];

const STATUS_TEXT_COLOR: Record<EnquiryStatus, string> = {
  New: 'text-[#EA580C] font-semibold',
  Reviewed: 'text-[#0284C7] font-semibold',
  Contacted: 'text-emerald-700 font-semibold',
  Closed: 'text-slate-500 font-medium',
};

export function AdminPage({ onNavigate }: AdminPageProps) {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(() => loadEnquiries());
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | EnquiryType>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const initial = loadEnquiries();
    return initial.length > 0 ? initial[0].id : null;
  });
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (typeFilter !== 'All' && item.enquiryType !== typeFilter) return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.companyName.toLowerCase().includes(q) ||
        item.jobPosition.toLowerCase().includes(q) ||
        item.preferredLocation.toLowerCase().includes(q) ||
        item.serviceRequired.toLowerCase().includes(q) ||
        item.emailAddress.toLowerCase().includes(q)
      );
    });
  }, [enquiries, searchQuery, typeFilter, statusFilter]);

  const selected = useMemo(
    () => enquiries.find((item) => item.id === selectedId) || null,
    [enquiries, selectedId]
  );

  const counts = useMemo(() => {
    return {
      total: enquiries.length,
      employers: enquiries.filter((e) => e.enquiryType === 'Employer').length,
      candidates: enquiries.filter((e) => e.enquiryType === 'Job Seeker').length,
      pending: enquiries.filter((e) => e.status === 'New').length,
    };
  }, [enquiries]);

  const handleStatusChange = (id: string, status: EnquiryStatus) => {
    const next = updateEnquiry(id, { status });
    setEnquiries(next);
  };

  const handleNotesChange = (id: string, adminNotes: string) => {
    const next = updateEnquiry(id, { adminNotes });
    setEnquiries(next);
  };

  const handleDelete = (id: string) => {
    const next = deleteEnquiry(id);
    setEnquiries(next);
    setConfirmDeleteId(null);
    if (selectedId === id) {
      setSelectedId(next.length > 0 ? next[0].id : null);
    }
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  return (
    <div className="min-h-[75vh] bg-[#F6F8FB]">
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold">Admin Enquiries</h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Review, update status, add notes, and export employer and job-seeker enquiries
              submitted through this browser.
            </p>
          </div>
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={() => exportEnquiriesToCsv(filtered)}
            className="inline-flex items-center gap-2 min-h-10 px-4 py-2 text-sm font-semibold text-[#0B1F3A] bg-white hover:bg-sky-50 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-8">
        {/* KPI Strip (Live real counts from localStorage) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white border border-slate-200 rounded-lg p-5">
            <p className="text-xs text-slate-500 font-medium">Total Enquiries</p>
            <p className="text-3xl font-bold text-[#0B1F3A] mt-1 tabular-nums">{counts.total}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-5">
            <p className="text-xs text-slate-500 font-medium">Employer Requests</p>
            <p className="text-3xl font-bold text-[#0B1F3A] mt-1 tabular-nums">
              {counts.employers}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-5">
            <p className="text-xs text-slate-500 font-medium">Job Seeker Enquiries</p>
            <p className="text-3xl font-bold text-[#0B1F3A] mt-1 tabular-nums">
              {counts.candidates}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-5">
            <p className="text-xs text-slate-500 font-medium">New / Unreviewed</p>
            <p className="text-3xl font-bold text-[#EA580C] mt-1 tabular-nums">{counts.pending}</p>
          </div>
        </div>

        {/* Storage Notice */}
        <p className="text-xs text-slate-600 bg-white border border-slate-200 rounded-md px-4 py-3">
          Storage note: Enquiries are currently stored in this browser&apos;s local storage so no
          external database is required. For multi-user cloud access across devices, connect a
          database backend before live production launch.
        </p>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, company, role, location, or ref ID..."
              className="w-full min-h-10 pl-10 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-md">
              {(['All', 'Employer', 'Job Seeker'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTypeFilter(type)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                    typeFilter === type
                      ? 'bg-white text-[#0B1F3A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | EnquiryStatus)}
              className="min-h-9 px-3 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-md text-[#0B1F3A]"
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Main Workspace */}
        {enquiries.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg py-16 px-6 text-center space-y-4">
            <Inbox className="w-10 h-10 text-slate-300 mx-auto" strokeWidth={1.5} />
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-[#0B1F3A]">No Enquiries Yet</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Submitted employer hiring requests and job-seeker enquiries will appear here for
                review and follow-up.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', { enquiryType: 'Employer' })}
              className="inline-flex items-center justify-center min-h-10 px-5 py-2 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors cursor-pointer"
            >
              Open Enquiry Form
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* List */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
              {filtered.length === 0 ? (
                <p className="p-8 text-sm text-slate-500 text-center">
                  No enquiries match your current search or filter criteria.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                        <th className="py-3 px-4">Applicant / Company</th>
                        <th className="py-3 px-4">Role &amp; Type</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filtered.map((item) => {
                        const isSelected = item.id === selectedId;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => {
                              setSelectedId(item.id);
                              setConfirmDeleteId(null);
                            }}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? 'bg-sky-50/70' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="py-3.5 px-4 align-top">
                              <p className="font-semibold text-[#0B1F3A]">{item.fullName}</p>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {item.companyName || item.preferredLocation}
                                <span aria-hidden="true"> · </span>
                                <span className="tabular-nums">{item.id}</span>
                              </p>
                            </td>
                            <td className="py-3.5 px-4 align-top">
                              <p className="text-[#0B1F3A] font-medium">{item.jobPosition}</p>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {item.enquiryType}
                                {item.vacancies ? ` · ${item.vacancies} vacancies` : ''}
                              </p>
                            </td>
                            <td className="py-3.5 px-4 align-top text-xs text-slate-500 whitespace-nowrap tabular-nums">
                              {formatDate(item.createdAt)}
                            </td>
                            <td className="py-3.5 px-4 align-top text-xs whitespace-nowrap">
                              <span className={STATUS_TEXT_COLOR[item.status]}>{item.status}</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Detail Panel */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 space-y-6">
              {selected ? (
                <>
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                    <div className="space-y-1">
                      <p className="text-xs text-slate-500 tabular-nums">
                        {selected.id} · {selected.enquiryType} · {formatDate(selected.createdAt)}
                      </p>
                      <h2 className="text-xl font-bold text-[#0B1F3A]">{selected.fullName}</h2>
                      {selected.companyName && (
                        <p className="text-sm font-medium text-slate-600">{selected.companyName}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label
                      htmlFor="statusSelect"
                      className="block text-xs font-semibold text-slate-500"
                    >
                      Enquiry Status
                    </label>
                    <select
                      id="statusSelect"
                      value={selected.status}
                      onChange={(e) =>
                        handleStatusChange(selected.id, e.target.value as EnquiryStatus)
                      }
                      className="w-full min-h-10 px-3 py-2 text-sm font-medium bg-white border border-slate-300 rounded-md text-[#0B1F3A]"
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Service Required</dt>
                      <dd className="font-medium text-[#0B1F3A] mt-0.5">
                        {selected.serviceRequired}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Position / Designation</dt>
                      <dd className="font-medium text-[#0B1F3A] mt-0.5">{selected.jobPosition}</dd>
                    </div>
                    {selected.vacancies && (
                      <div>
                        <dt className="text-xs text-slate-500">Vacancies</dt>
                        <dd className="font-medium text-[#0B1F3A] mt-0.5 tabular-nums">
                          {selected.vacancies}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-xs text-slate-500">Preferred Location</dt>
                      <dd className="font-medium text-[#0B1F3A] mt-0.5">
                        {selected.preferredLocation}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Mobile Number</dt>
                      <dd className="font-medium text-[#0B1F3A] mt-0.5 tabular-nums">
                        {selected.mobileNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Email Address</dt>
                      <dd className="font-medium text-[#0B1F3A] mt-0.5 break-all">
                        {selected.emailAddress}
                      </dd>
                    </div>
                  </dl>

                  {selected.message && (
                    <div className="space-y-1.5 pt-3 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-500">Message</p>
                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                        {selected.message}
                      </p>
                    </div>
                  )}

                  <div className="space-y-1.5 pt-3 border-t border-slate-100">
                    <label
                      htmlFor="adminNotes"
                      className="block text-xs font-semibold text-slate-500"
                    >
                      Internal Follow-Up Notes
                    </label>
                    <textarea
                      id="adminNotes"
                      rows={3}
                      value={selected.adminNotes}
                      onChange={(e) => handleNotesChange(selected.id, e.target.value)}
                      placeholder="Add call notes, interview dates, or follow-up reminders..."
                      className="w-full px-3 py-2 text-sm text-[#0B1F3A] bg-slate-50 border border-slate-300 rounded-md focus:bg-white focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <a
                      href={`tel:${selected.mobileNumber.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] border border-slate-300 hover:border-[#0B1F3A] rounded-md transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call
                    </a>
                    <a
                      href={`mailto:${selected.emailAddress}?subject=${encodeURIComponent(
                        `Regarding your enquiry (${selected.id}) – Multifix Carrier Recruitment`
                      )}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] border border-slate-300 hover:border-[#0B1F3A] rounded-md transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Email
                    </a>
                    <a
                      href={`https://wa.me/${selected.mobileNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hello ${selected.fullName}, thank you for contacting Multifix Carrier Recruitment regarding ${selected.jobPosition} (${selected.id}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#EA580C] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                    {confirmDeleteId === selected.id ? (
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-red-700 font-medium">Delete this enquiry?</span>
                        <button
                          type="button"
                          onClick={() => handleDelete(selected.id)}
                          className="px-3 py-1.5 font-semibold text-white bg-red-700 hover:bg-red-800 rounded cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-3 py-1.5 font-medium text-slate-600 hover:text-[#0B1F3A] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(selected.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete enquiry
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-500">Select an enquiry to view details.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
