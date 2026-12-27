import { ArrowLeft } from 'lucide-react';
import { COMPANY_INFO, type PageRoute } from '../data/siteContent';

interface LegalPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function PrivacyPolicyPage({ onNavigate }: LegalPageProps) {
  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0284C7] hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>
          <h1 className="text-3xl font-bold text-[#0B1F3A]">Privacy Policy</h1>
          <p className="text-xs text-slate-500">Effective Date: March 2026 · {COMPANY_INFO.name}</p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1F3A]">1. Information We Collect</h2>
            <p>
              When you submit an employer or job-seeker enquiry through our website, we may collect
              your full name, company name (for employers), mobile number, email address, enquiry
              type, recruitment service requested, job position, number of vacancies, preferred
              location, and any message you choose to provide.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1F3A]">2. How We Use Information</h2>
            <p>
              We use enquiry details solely to understand hiring requirements, evaluate and
              coordinate suitable job opportunities, communicate with you regarding your enquiry,
              and maintain internal follow-up records.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1F3A]">3. Data Storage &amp; Sharing</h2>
            <p>
              We do not sell personal contact details to third parties. Information may be shared
              with prospective employers or candidates solely as part of an agreed recruitment
              process. In this preview version of the website, submitted enquiries are stored
              locally in your browser&apos;s storage.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1F3A]">4. Your Rights &amp; Contact</h2>
            <p>
              You may request updates or removal of your enquiry details by contacting us at{' '}
              <a
                href={COMPANY_INFO.emailHref}
                className="text-[#0284C7] hover:underline break-all"
              >
                {COMPANY_INFO.emailDisplay}
              </a>{' '}
              or visiting our office at {COMPANY_INFO.fullAddress}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function TermsPage({ onNavigate }: LegalPageProps) {
  return (
    <div className="bg-white py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0284C7] hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>
          <h1 className="text-3xl font-bold text-[#0B1F3A]">Terms &amp; Conditions</h1>
          <p className="text-xs text-slate-500">Effective Date: March 2026 · {COMPANY_INFO.name}</p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1F3A]">1. Use of Website</h2>
            <p>
              This website provides general information about the staffing and recruitment services
              offered by {COMPANY_INFO.name}. Submitting an enquiry does not create a binding
              service contract or guarantee of employment or placement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1F3A]">2. Accuracy of Information</h2>
            <p>
              Users agree to provide accurate, current contact and requirement details when
              submitting employer or candidate enquiries. Service terms, coverage, and timelines
              are confirmed in writing under separate agreements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1F3A]">3. Statutory Compliance</h2>
            <p>
              All permanent recruitment and contract staffing arrangements are subject to mutually
              agreed commercial terms as well as applicable Indian employment and statutory
              compliance requirements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#0B1F3A]">4. Updates to Terms</h2>
            <p>
              We may revise these terms periodically as our services evolve. Continued use of the
              website indicates acceptance of the updated terms. Questions may be directed to{' '}
              <a
                href={COMPANY_INFO.emailHref}
                className="text-[#0284C7] hover:underline break-all"
              >
                {COMPANY_INFO.emailDisplay}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
