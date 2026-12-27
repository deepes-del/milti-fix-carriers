export type EnquiryType = 'Employer' | 'Job Seeker';

export type EnquiryStatus = 'New' | 'Reviewed' | 'Contacted' | 'Closed';

export interface EnquiryRecord {
  id: string;
  createdAt: string;
  fullName: string;
  companyName: string;
  mobileNumber: string;
  emailAddress: string;
  enquiryType: EnquiryType;
  serviceRequired: string;
  jobPosition: string;
  vacancies: string;
  preferredLocation: string;
  message: string;
  status: EnquiryStatus;
  adminNotes: string;
}

const STORAGE_KEY = 'multifix_carrier_enquiries_v1';

export function loadEnquiries(): EnquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveEnquiries(enquiries: EnquiryRecord[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function addEnquiry(
  input: Omit<EnquiryRecord, 'id' | 'createdAt' | 'status' | 'adminNotes'>
): EnquiryRecord {
  const newRecord: EnquiryRecord = {
    ...input,
    id: `MCR-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'New',
    adminNotes: '',
  };
  const existing = loadEnquiries();
  saveEnquiries([newRecord, ...existing]);
  return newRecord;
}

export function updateEnquiry(
  id: string,
  patch: Partial<Pick<EnquiryRecord, 'status' | 'adminNotes'>>
): EnquiryRecord[] {
  const updated = loadEnquiries().map((item) =>
    item.id === id ? { ...item, ...patch } : item
  );
  saveEnquiries(updated);
  return updated;
}

export function deleteEnquiry(id: string): EnquiryRecord[] {
  const updated = loadEnquiries().filter((item) => item.id !== id);
  saveEnquiries(updated);
  return updated;
}

export function exportEnquiriesToCsv(enquiries: EnquiryRecord[]): void {
  const headers = [
    'Reference ID',
    'Submitted Date',
    'Status',
    'Enquiry Type',
    'Full Name',
    'Company Name',
    'Mobile Number',
    'Email Address',
    'Service Required',
    'Job Position / Designation',
    'Number of Vacancies',
    'Preferred Location',
    'Message',
    'Admin Notes',
  ];

  const escapeCsv = (value: string) => {
    const safe = value.replace(/"/g, '""');
    return `"${safe}"`;
  };

  const rows = enquiries.map((e) =>
    [
      e.id,
      new Date(e.createdAt).toLocaleString('en-IN'),
      e.status,
      e.enquiryType,
      e.fullName,
      e.companyName,
      e.mobileNumber,
      e.emailAddress,
      e.serviceRequired,
      e.jobPosition,
      e.vacancies,
      e.preferredLocation,
      e.message,
      e.adminNotes,
    ]
      .map(escapeCsv)
      .join(',')
  );

  const csvContent = [headers.map(escapeCsv).join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `multifix-carrier-enquiries-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
