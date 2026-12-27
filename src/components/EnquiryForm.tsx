import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl, SERVICE_OPTIONS } from '../data/siteContent';
import { addEnquiry, type EnquiryRecord, type EnquiryType } from '../types/enquiry';

interface EnquiryFormProps {
  initialType?: EnquiryType;
  onSubmitted?: (record: EnquiryRecord) => void;
}

interface FormValues {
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
  consent: boolean;
}

const DEFAULT_VALUES: FormValues = {
  fullName: '',
  companyName: '',
  mobileNumber: '',
  emailAddress: '',
  enquiryType: 'Employer',
  serviceRequired: SERVICE_OPTIONS[0],
  jobPosition: '',
  vacancies: '',
  preferredLocation: 'Bengaluru',
  message: '',
  consent: false,
};

export function EnquiryForm({ initialType = 'Employer', onSubmitted }: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    ...DEFAULT_VALUES,
    enquiryType: initialType,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<EnquiryRecord | null>(null);

  useEffect(() => {
    setValues((prev) => ({ ...prev, enquiryType: initialType }));
  }, [initialType]);

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (values.enquiryType === 'Employer' && !values.companyName.trim()) {
      nextErrors.companyName = 'Please enter your company name.';
    }
    const digits = values.mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.emailAddress.trim())) {
      nextErrors.emailAddress = 'Please enter a valid email address.';
    }
    if (!values.jobPosition.trim()) {
      nextErrors.jobPosition = 'Please specify the job position or designation.';
    }
    if (values.enquiryType === 'Employer' && values.vacancies.trim()) {
      const parsedCount = Number(values.vacancies);
      if (!Number.isInteger(parsedCount) || parsedCount < 1) {
        nextErrors.vacancies = 'Enter a positive whole number of vacancies.';
      }
    }
    if (!values.preferredLocation.trim()) {
      nextErrors.preferredLocation = 'Please enter a preferred work location.';
    }
    if (!values.consent) {
      nextErrors.consent = 'Please confirm permission for us to contact you about this enquiry.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const saved = addEnquiry({
      fullName: values.fullName.trim(),
      companyName: values.enquiryType === 'Employer' ? values.companyName.trim() : '',
      mobileNumber: values.mobileNumber.trim(),
      emailAddress: values.emailAddress.trim(),
      enquiryType: values.enquiryType,
      serviceRequired: values.serviceRequired,
      jobPosition: values.jobPosition.trim(),
      vacancies: values.enquiryType === 'Employer' ? values.vacancies.trim() : '',
      preferredLocation: values.preferredLocation.trim(),
      message: values.message.trim(),
    });

    setSubmittedRecord(saved);
    onSubmitted?.(saved);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setValues({ ...DEFAULT_VALUES, enquiryType: values.enquiryType });
    setErrors({});
  };

  if (submittedRecord) {
    const waText = [
      `Hello Multifix Carrier Recruitment, I just submitted an enquiry (Ref: ${submittedRecord.id}).`,
      `Type: ${submittedRecord.enquiryType}`,
      `Name: ${submittedRecord.fullName}`,
      submittedRecord.companyName ? `Company: ${submittedRecord.companyName}` : '',
      `Service: ${submittedRecord.serviceRequired}`,
      `Position: ${submittedRecord.jobPosition}`,
      submittedRecord.vacancies ? `Vacancies: ${submittedRecord.vacancies}` : '',
      `Location: ${submittedRecord.preferredLocation}`,
    ]
      .filter(Boolean)
      .join('\n');

    return (
      <div className="bg-[#F6F8FB] border border-slate-200 rounded-lg p-7 sm:p-9 space-y-5">
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#0284C7] shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h3 className="text-xl font-semibold text-[#0B1F3A]">
              Enquiry Received — {submittedRecord.id}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Thank you, {submittedRecord.fullName}. Your{' '}
              {submittedRecord.enquiryType.toLowerCase()} enquiry for{' '}
              <span className="font-medium text-[#0B1F3A]">{submittedRecord.jobPosition}</span> has
              been saved locally in the Admin Enquiries view.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-slate-200 text-sm">
          <div>
            <dt className="text-slate-500">Enquiry Type</dt>
            <dd className="font-medium text-[#0B1F3A]">{submittedRecord.enquiryType}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Service</dt>
            <dd className="font-medium text-[#0B1F3A]">{submittedRecord.serviceRequired}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Preferred Location</dt>
            <dd className="font-medium text-[#0B1F3A]">{submittedRecord.preferredLocation}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Contact Number</dt>
            <dd className="font-medium text-[#0B1F3A] tabular-nums">
              {submittedRecord.mobileNumber}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3 pt-3">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send Details on WhatsApp
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] border border-slate-300 hover:border-[#0B1F3A] rounded-md transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full min-h-11 px-3.5 py-2.5 text-sm text-[#0B1F3A] bg-white border border-slate-300 rounded-md placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/15 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="space-y-2">
        <span className="block text-sm font-medium text-[#0B1F3A]">Enquiry Type</span>
        <div
          className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200"
          role="tablist"
          aria-label="Enquiry type"
        >
          {(['Employer', 'Job Seeker'] as EnquiryType[]).map((type) => {
            const active = values.enquiryType === type;
            return (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => updateField('enquiryType', type)}
                className={`min-h-10 px-5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#0B1F3A] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {type === 'Employer' ? 'Employer (Hire Talent)' : 'Job Seeker (Find a Job)'}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
            Full Name <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Enter your full name"
            className={inputBase}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
        </div>

        {values.enquiryType === 'Employer' ? (
          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
              Company Name <span className="text-[#EA580C]">*</span>
            </label>
            <input
              id="companyName"
              type="text"
              autoComplete="organization"
              value={values.companyName}
              onChange={(e) => updateField('companyName', e.target.value)}
              placeholder="Your organization name"
              className={inputBase}
            />
            {errors.companyName && (
              <p className="mt-1 text-xs text-red-700">{errors.companyName}</p>
            )}
          </div>
        ) : (
          <div>
            <label
              htmlFor="preferredLocationCandidate"
              className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
            >
              Preferred Location <span className="text-[#EA580C]">*</span>
            </label>
            <input
              id="preferredLocationCandidate"
              type="text"
              value={values.preferredLocation}
              onChange={(e) => updateField('preferredLocation', e.target.value)}
              placeholder="e.g., Bengaluru, Karnataka"
              className={inputBase}
            />
            {errors.preferredLocation && (
              <p className="mt-1 text-xs text-red-700">{errors.preferredLocation}</p>
            )}
          </div>
        )}

        <div>
          <label htmlFor="mobileNumber" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
            Mobile Number <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id="mobileNumber"
            type="tel"
            autoComplete="tel"
            value={values.mobileNumber}
            onChange={(e) => updateField('mobileNumber', e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={`${inputBase} tabular-nums`}
          />
          {errors.mobileNumber && (
            <p className="mt-1 text-xs text-red-700">{errors.mobileNumber}</p>
          )}
        </div>

        <div>
          <label htmlFor="emailAddress" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
            Email Address <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id="emailAddress"
            type="email"
            autoComplete="email"
            value={values.emailAddress}
            onChange={(e) => updateField('emailAddress', e.target.value)}
            placeholder="you@example.com"
            className={inputBase}
          />
          {errors.emailAddress && (
            <p className="mt-1 text-xs text-red-700">{errors.emailAddress}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="serviceRequired"
            className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
          >
            Recruitment Service Required
          </label>
          <select
            id="serviceRequired"
            value={values.serviceRequired}
            onChange={(e) => updateField('serviceRequired', e.target.value)}
            className={inputBase}
          >
            {SERVICE_OPTIONS.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="jobPosition" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
            Job Position / Designation <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id="jobPosition"
            type="text"
            value={values.jobPosition}
            onChange={(e) => updateField('jobPosition', e.target.value)}
            placeholder={
              values.enquiryType === 'Employer'
                ? 'e.g., Warehouse Associates, HR Executive'
                : 'e.g., Picker & Packer, Sales Executive'
            }
            className={inputBase}
          />
          {errors.jobPosition && <p className="mt-1 text-xs text-red-700">{errors.jobPosition}</p>}
        </div>

        {values.enquiryType === 'Employer' && (
          <>
            <div>
              <label htmlFor="vacancies" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
                Number of Vacancies
              </label>
              <input
                id="vacancies"
                type="number"
                min={1}
                step={1}
                value={values.vacancies}
                onChange={(e) => updateField('vacancies', e.target.value)}
                placeholder="e.g., 10, 50, 200"
                className={`${inputBase} tabular-nums`}
              />
              {errors.vacancies && <p className="mt-1 text-xs text-red-700">{errors.vacancies}</p>}
            </div>

            <div>
              <label
                htmlFor="preferredLocation"
                className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
              >
                Preferred Location <span className="text-[#EA580C]">*</span>
              </label>
              <input
                id="preferredLocation"
                type="text"
                value={values.preferredLocation}
                onChange={(e) => updateField('preferredLocation', e.target.value)}
                placeholder="e.g., Bengaluru, Karnataka"
                className={inputBase}
              />
              {errors.preferredLocation && (
                <p className="mt-1 text-xs text-red-700">{errors.preferredLocation}</p>
              )}
            </div>
          </>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder={
            values.enquiryType === 'Employer'
              ? 'Share role requirements, shift preferences, experience level, or timeline...'
              : 'Share your experience, availability, and preferred role type...'
          }
          className={`${inputBase} resize-y`}
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => updateField('consent', e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0B1F3A] focus:ring-[#0284C7]"
          />
          <span>
            I agree to be contacted by Multifix Carrier Recruitment regarding this enquiry in
            accordance with the Privacy Policy.
          </span>
        </label>
        {errors.consent && <p className="mt-1.5 text-xs text-red-700">{errors.consent}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 min-h-11 px-7 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          Submit Enquiry
        </button>
        <p className="text-xs text-slate-500">
          Enquiries are saved for review in the Admin Enquiries workspace.
        </p>
      </div>
    </form>
  );
}
